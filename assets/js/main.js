/* ============================================================
   ANDRADE VIXTOR — main.js
   ------------------------------------------------------------
   JavaScript puro, sem framework. Três coisas só:
   1. Menu mobile (botão hambúrguer abre/fecha)
   2. Animação leve de entrada dos blocos ao rolar a página
   3. Ano automático no rodapé

   Todas as páginas carregam este arquivo no final do <body>.
   ============================================================ */

// Espera o HTML carregar antes de mexer nos elementos
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MENU MOBILE ----------
     O botão #menu-botao alterna a classe "aberto" no menu.
     O visual de aberto/fechado fica no CSS (seção MENU MOBILE). */
  var botaoMenu = document.getElementById("menu-botao");
  var menu = document.getElementById("menu");

  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
      menu.classList.toggle("aberto");
    });

    // Ao clicar num link do menu, fecha o menu (útil no celular,
    // porque os links da index rolam para seções da mesma página)
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("aberto");
      });
    });
  }

  /* ---------- 2. ANIMAÇÃO DE ENTRADA ----------
     Todo elemento com a classe "revelar" no HTML ganha a
     animação: começa invisível (.animar) e aparece (.visivel)
     quando entra na tela. Se o navegador for antigo e não
     tiver IntersectionObserver, o conteúdo aparece direto. */
  var elementos = document.querySelectorAll(".revelar");

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target); // anima uma vez só
        }
      });
    }, { threshold: 0.12 }); // dispara quando 12% do bloco aparece

    elementos.forEach(function (el) {
      el.classList.add("animar"); // só esconde se o JS estiver ativo
      observador.observe(el);
    });
  }

  /* ---------- 3. ANO AUTOMÁTICO NO RODAPÉ ----------
     Procura <span id="ano"></span> e coloca o ano atual.
     Assim nunca precisa lembrar de atualizar na virada do ano. */
  var ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
});
