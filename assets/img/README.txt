PASTA DE IMAGENS — assets/img/
================================

LOGO OFICIAL (folha de identidade final aprovada pelo Victor):
- logo-simbolo.svg .... símbolo oficial: quadrado arredondado preto,
                        "<" branco, A/V entrelaçado (branco + lime),
                        ">" lime e cursor de terminal embaixo.
                        É também o favicon do site.
- logo-horizontal.svg . assinatura horizontal pra artes: símbolo +
                        ANDRADE VIXTOR + tagline (fundo transparente).

Outras imagens que podem entrar aqui:
- fotos dos projetos .. prints/telas de cada projeto, se quiser mostrar
- foto do Victor ...... pra seção "Sobre", se quiser

COMO A LOGO É USADA NO SITE:
- Cabeçalho e rodapé de cada página: o mesmo desenho em SVG inline
  (classe .logo-simbolo), pra carregar junto com a página.
- Favicon: <link rel="icon" href="assets/img/logo-simbolo.svg">
  (nas páginas dentro de projetos/: ../assets/img/logo-simbolo.svg)

QUANDO O VICTOR VETORIZAR A LOGO NO COREL:
1. Exporte o símbolo como SVG e substitua o arquivo
   assets/img/logo-simbolo.svg MANTENDO O NOME — o favicon
   atualiza sozinho.
2. Se quiser, substitua também o logo-horizontal.svg.
3. Pra atualizar cabeçalho/rodapé, troque o bloco
   <svg class="logo-simbolo">...</svg> de cada página por:
   <img class="logo-simbolo" src="assets/img/logo-simbolo.svg" alt="Andrade Vixtor">
   (em projetos/: ../assets/img/logo-simbolo.svg)

CAPAS DOS PROJETOS (pasta projetos/)
------------------------------------
adriana.jpg, nossa-historia.jpg = telas reais dos sites no ar.
your-best-barber.jpg, brasa-e-pao.jpg, studio-fit-bronze.jpg =
capas estilizadas das demos fictícias (1200x750).
Para trocar por foto/print real: substitua o arquivo mantendo
o nome — cards da index e páginas dos projetos atualizam juntos.
