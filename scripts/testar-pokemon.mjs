// Testes de integração em Chromium, sem dependência de produção.
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const axePath=require.resolve('axe-core/axe.min.js');

const base = process.argv[2] || '/';
const raiz = resolve('dist');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
const server = http.createServer(async (req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    if(!url.pathname.startsWith(base)){res.writeHead(404).end();return}
    let p=resolve(raiz,decodeURIComponent(url.pathname.slice(base.length)));
    if(p!==raiz&&!p.startsWith(raiz+sep)){res.writeHead(403).end();return}
    if((await stat(p)).isDirectory())p=resolve(p,'index.html');
    res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'}).end(await readFile(p));
  }catch{res.writeHead(404).end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const origem='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
try {
  for(const width of [320,390,1440]){
    const page=await browser.newPage({viewport:{width,height:900}});
    const erros=[], chamadas=[];
    page.on('pageerror',e=>erros.push(e.message));
    page.on('request',r=>{if(r.url().includes('/dados/pokemon-desigualdade/temporal.json'))chamadas.push(r.url())});
    page.on('response',r=>{if(r.status()>=400)erros.push(r.status()+' '+r.url())});
    await page.goto(origem+base);
    await page.locator('button[data-filter="pop"]').click();
    const link=page.locator('[data-topic="pop"] a[href*="pokemon-desigualdade"]');
    assert.equal(await link.count(),1);
    assert.ok(await link.isVisible());
    assert.equal(await page.locator('[data-topic="dados-e-ia"]').isVisible(),false);
    await page.locator('button[data-filter="dados-e-ia"]').click();
    assert.equal(await link.isVisible(),false);
    await page.locator('button[data-filter="todos"]').click();
    await link.click();
    await page.waitForURL(origem+base+'analises/pokemon-desigualdade/');
    assert.equal(await page.locator('meta[name="robots"][content*="noindex"]').count(),0);
    await page.waitForFunction(()=>document.querySelectorAll('#rank .bar-row').length===20);
    assert.equal(await page.locator('#matriz button').count(),1025);
    assert.equal(chamadas.length,0,'dados temporais não devem carregar na abertura');
    assert.equal(await page.locator('body > header').count(),1);
    for(const q of ['50','#0050','Diglett']){
      await page.fill('#rank-busca',q);
      await page.waitForFunction(()=>document.querySelector('#rank').textContent.includes('Diglett (#0050)'));
      assert.equal(await page.locator('#rank .bar-row').count(),1);
    }
    await page.fill('#rank-busca','');
    await page.selectOption('#rank-limite','50');
    assert.equal(await page.locator('#rank .bar-row').count(),50);
    await page.locator('#matriz button').first().focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#matriz button').nth(1).getAttribute('aria-pressed'),'true');
    await page.locator('#tempo-details summary').click();
    await page.waitForFunction(()=>document.querySelector('#iria').textContent.includes('Pikachu'));
    await page.selectOption('#cenario-iria','iria_sem_colecoes_promocionais');
    await page.waitForFunction(()=>document.querySelector('#iria .bar-row').textContent.includes('Ogerpon'));
    await page.locator('#exp-details summary').click();
    await page.waitForFunction(()=>document.querySelector('#exp-stats').textContent.includes('32,06%'));
    await page.uncheck('#unova');
    await page.waitForFunction(()=>document.querySelector('#exp-stats').textContent.includes('7,06%'));
    await page.fill('#dex-busca','130');
    await page.waitForFunction(()=>document.querySelector('#fichas').textContent.includes('Gyarados'));
    await page.locator('#historico-details summary').click();
    await page.waitForFunction(()=>document.querySelectorAll('#historico .bar-row').length===28);
    assert.equal(chamadas.length,1,'cache do JSON temporal');
    const larguras=await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('#pika-pontos i').getBoundingClientRect().width,document.querySelector('#kubfu-pontos i').getBoundingClientRect().width]);
    assert.ok(larguras[0]<=width, 'overflow horizontal: '+larguras[0]+' > '+width);
    assert.equal(larguras[1],larguras[2]);
    assert.deepEqual(erros,[]);
    assert.ok((await page.locator('#metodologia').textContent()).includes('Copyright (c) 2021 TCGdex'));
    await page.addScriptTag({path:axePath});
    const a11y=await page.evaluate(async()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
    console.log('Acessibilidade',base,width,JSON.stringify(a11y.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))));
    assert.equal(a11y.violations.length,0,'Violações automatizadas de acessibilidade; consultar log');
    console.log(base,width,'px: OK');
    await page.close();
  }
}finally{await browser.close();server.close()}
