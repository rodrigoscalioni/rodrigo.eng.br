# Publicação

Em Settings > Pages, selecione GitHub Actions. Em Actions > Publicar site, execute Run workflow na main. Confirme a URL retornada. Endereço provisório esperado: https://rodrigoscalioni.github.io/rodrigo.eng.br/.

Para o domínio próprio, verifique a propriedade nas configurações pessoais do GitHub Pages, configure o domínio personalizado e os registros DNS conforme a documentação oficial. Preserve registros de e-mail e outros serviços. Após salvar o domínio personalizado e obter a confirmação DNS, execute novamente o workflow Publicar site na branch main, mesmo que o certificado HTTPS ainda esteja pendente. A compilação anterior pode conter caminhos de CSS e JavaScript com o prefixo /rodrigo.eng.br/ do endereço provisório. O configure-pages deve informar a nova origem https://rodrigo.eng.br e o caminho base vazio ou raiz. Confirme nos logs e teste a página inicial, os gráficos e a navegação. Após a emissão do certificado, confirme Enforce HTTPS e teste os acessos por HTTPS e www.

O site é beta; os exemplos são fictícios.
