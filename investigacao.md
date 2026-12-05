# Investigação de uma requisição real

Site analisado: https://ifgoiano.edu.br/home/index.php

## 1. Qual site você escolheu e por quê?

Escolhi o site do IF Goiano ifgoiano.edu.br porque é a instituição onde eu estudo e eu uso na minha rotina

## 2. Quantas requisições a página fez ao ser carregada?

Na primeira vez que recarreguei, a página fez 58 requisições, com 60,6 kB transferidos, 10,0 MB de recursos e 2,00 s de tempo total. Em outras recargas o número variou um pouco (54 e 55 requisições), acho que por que parte dos arquivos já estava no cache do navegador

## 3. Qual foi o método e o código de status da primeira requisição, a do documento?

A primeira requisição foi o documento `index.php`, com o método GET e o status 200 OK, o que quer dizer que o servidor encontrou a página e a devolveu normalmente. O tipo do conteúdo veio como text/html com charset utf-8

## 4. Que tipos de arquivo aparecem na lista, além do documento HTML?

Apareceram vários tipos:
- CSS (stylesheet): bootstrap.min.css, template-verde.css, font-awesome.min.css, entre outros, 9 arquivos no total
- JavaScript (script): bootstrap.min.js, jquery.cookie.min.js, template.min.js
- Imagens: png, jpeg, gif e svg+xml (banners, notícias, bandeiras dos idiomas, ícones das redes sociais)
- Fontes (font): arquivos .woff como opensans-400-webfont.woff e Simple-Line-Icons.woff2
- Ícone da aba: favicon.ico (tipo x-icon)

## 5. Alguma requisição retornou código diferente de 200? Qual e o que ele significa?

Nas requisições que consegui ver, todas voltaram com 200, menos duas: dois arquivos `barra.js` ficaram em vermelho com a situação "(failed) net::ERR_BLOCKED_BY_ORB". Isso não é um código de status HTTP como 404 ou 301: quem barrou foi o próprio navegador. ORB (Opaque Response Blocking) é uma proteção que bloqueia respostas de outros endereços quando o conteúdo não parece ser do tipo esperado, nesse caso um script. Por isso o arquivo não foi carregado e tem 0,0 kB de tamanho

## 6. O endereço começa com http:// ou https://? O que isso muda?

Começa com https://. Isso significa que a conexão entre o meu navegador e o servidor é criptografada, então ninguém no meio do caminho consegue ler ou alterar os dados facilmente. Com http:// os dados trafegam sem essa proteção

## 7. Na aba Elementos, localize o título principal da página. Que elemento foi usado?

Foi usado o elemento `h1`, com a classe "portal-title corto", e o texto "Instituto Federal Goiano"

## 8. Com a largura em cerca de 400 pixels, o que muda no layout?

Com 400 px o layout fica em uma coluna só: o título quebra em duas linhas e fica centralizado, a caixa de busca ocupa uma linha inteira e os links do topo (SUAP, Contato, etc.) quebram em várias linhas. Também aparece um botão "MENU" e o banner e a notícia em destaque diminuem para caber na largura da tela