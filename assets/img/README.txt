PASTA DE IMAGENS — assets/img/
================================

Aqui entram as imagens do site:
- logo.svg ............ logo vetorizada (quando o Victor vetorizar no Corel)
- favicon.png ......... ícone da aba do navegador
- fotos dos projetos .. prints/telas de cada projeto, se quiser mostrar
- foto do Victor ...... pra seção "Sobre", se quiser

Por enquanto o site não usa nenhuma imagem externa:
o símbolo <AV> é desenhado em SVG direto no HTML (cabeçalho e rodapé
de cada página) e o favicon também é um SVG inline.

QUANDO A LOGO ESTIVER VETORIZADA:
1. Salve o arquivo como assets/img/logo.svg
2. Em cada página, troque o bloco <svg class="logo-simbolo">...</svg>
   por: <img class="logo-simbolo" src="assets/img/logo.svg" alt="Andrade Vixtor">
   (nas páginas dentro de projetos/, o caminho é ../assets/img/logo.svg)
3. Para o favicon, troque a linha do <link rel="icon"> no <head> por:
   <link rel="icon" href="assets/img/favicon.png">
   (em projetos/: ../assets/img/favicon.png)
