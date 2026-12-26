/* ============================================================
   ANDRADE VIXTOR — main.js
   ------------------------------------------------------------
   JavaScript puro, sem framework. Quatro coisas:
   1. Menu mobile (botão hambúrguer abre/fecha)
   2. Animações com GSAP + ScrollTrigger (arquivos em
      assets/js/vendor/, vendorizados: sem depender de CDN,
      funciona até no navegador interno do Instagram/WhatsApp)
   3. Contadores de números animando ao entrar na tela
   4. Ano automático no rodapé

   PERSONALIDADE DO MOVIMENTO (identidade Andrade Vixtor):
   energetic e preciso — entradas curtas e firmes, easing
   que desacelera no fim (power3.out), sem overshoot fofo.

   REGRA DE OURO: o estado final é sempre legível sem
   animação. Se o GSAP não carregar, cai para a animação
   simples antiga (IntersectionObserver + CSS). Se a pessoa
   pediu menos movimento no aparelho (prefers-reduced-motion),
   nada se move e o conteúdo aparece direto. Só animamos
   transform e opacity (nunca largura/altura), pra não
   travar no celular nem gerar salto de layout.

   Todas as páginas carregam este arquivo no final do <body>,
   depois dos scripts do GSAP.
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

  /* ---------- 2. ANIMAÇÕES ----------
     Três caminhos, nesta ordem:
     a) prefers-reduced-motion: não anima nada.
     b) GSAP carregou: animação completa (hero coreografado,
        revelação por scroll com stagger, parallax sutil).
     c) GSAP não carregou: animação simples de reserva. */
  var menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var temGsap = typeof window.gsap !== "undefined" &&
                typeof window.ScrollTrigger !== "undefined";

  if (!menosMovimento && temGsap) {
    animarComGsap();
  } else if (!menosMovimento) {
    animarReserva();
  }
  // Se menosMovimento: não faz nada — tudo já está visível no HTML.

  /* ---------- 2a. ANIMAÇÃO COMPLETA (GSAP) ---------- */
  function animarComGsap() {
    gsap.registerPlugin(ScrollTrigger);

    // Curva assinatura da marca: entrada firme que desacelera.
    var EASE = "power3.out";

    /* --- Hero da index: entrada coreografada ---
       Ordem que guia o olho: pílula → ANDRADE → VIXTOR. →
       tagline → texto → botões → card de números.
       Cada etapa entra um pouco depois da anterior (posição
       relativa "-=0.35" = começa antes da anterior terminar),
       total em torno de 1,2s: rápido, sem enrolar. */
    if (document.querySelector(".hero")) {
      var hero = gsap.timeline({ defaults: { ease: EASE } });
      hero
        .from(".hero-agenda", { y: 18, opacity: 0, duration: 0.45 })
        .from(".hero-titulo-andrade", { y: 46, opacity: 0, duration: 0.6 }, "-=0.25")
        .from(".hero-titulo-vixtor", { y: 46, opacity: 0, duration: 0.6 }, "-=0.42")
        .from(".hero-tagline", { y: 20, opacity: 0, duration: 0.45 }, "-=0.35")
        .from(".hero-texto", { y: 20, opacity: 0, duration: 0.45 }, "-=0.32")
        .from(".hero-botoes > *", { y: 16, opacity: 0, duration: 0.4, stagger: 0.09 }, "-=0.3")
        .from(".numeros-card", { y: 28, opacity: 0, duration: 0.55 }, "-=0.22");

      /* Parallax sutil da marca d'água <AV>: ela se move mais
         devagar que o conteúdo enquanto o hero sai da tela.
         Sem pin (pin no celular quebra altura/rolagem) e só
         transform, então não gera scroll horizontal — o hero
         já tem overflow:hidden no CSS cortando a marca. */
      gsap.to(".hero-marca-dagua", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true // amarrado à rolagem, sem duração própria
        }
      });
    }

    /* --- Topo da página de projeto (projetos/*.html) ---
       Mesma personalidade, sequência mais curta: voltar →
       selo/título → resumo → botão. A capa grande entra pela
       revelação por scroll abaixo (ela tem classe .revelar). */
    if (document.querySelector(".projeto-hero")) {
      var topo = gsap.timeline({ defaults: { ease: EASE } });
      topo
        .from(".projeto-hero .voltar", { y: 14, opacity: 0, duration: 0.35 })
        .from(".projeto-hero h1", { y: 34, opacity: 0, duration: 0.55 }, "-=0.18")
        .from(".projeto-hero .resumo", { y: 18, opacity: 0, duration: 0.45 }, "-=0.35")
        .from(".projeto-hero .btn", { y: 14, opacity: 0, duration: 0.4 }, "-=0.3");
    }

    /* --- Revelação por scroll (classe .revelar) ---
       Cards dentro de grade (serviços/projetos/planos) entram
       em cascata (stagger) quando a grade aparece: o olho lê
       da esquerda pra direita, de cima pra baixo.
       Blocos soltos (sobre, contato, capa do projeto) entram
       um a um. O card de números do hero fica de fora porque
       já entrou na timeline do hero. */
    var grades = ".servicos-grid, .projetos-grid, .planos-grid";
    document.querySelectorAll(grades).forEach(function (grade) {
      var cards = grade.querySelectorAll(".revelar");
      if (!cards.length) return;
      gsap.from(cards, {
        y: 34,
        opacity: 0,
        duration: 0.55,
        ease: EASE,
        stagger: 0.09, // cascata curta: lista grande não pode demorar
        scrollTrigger: {
          trigger: grade,
          start: "top 86%", // dispara um pouco antes de encostar na tela
          once: true        // anima uma vez só, não repete ao voltar
        }
      });
    });

    document.querySelectorAll(".revelar").forEach(function (el) {
      // Pula quem já foi animado: cards de grade e card de números
      if (el.closest(grades) || el.classList.contains("numeros-card")) return;
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: EASE,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });

    /* --- Títulos de seção: etiqueta + título + subtítulo ---
       Entram juntos, de leve, pra dar ritmo à rolagem sem
       competir com os cards (que são o herói de cada seção). */
    document.querySelectorAll("section .etiqueta").forEach(function (etiqueta) {
      var grupo = [etiqueta];
      var titulo = etiqueta.parentElement.querySelector(".secao-titulo");
      var sub = etiqueta.parentElement.querySelector(".secao-sub");
      if (titulo) grupo.push(titulo);
      if (sub) grupo.push(sub);
      gsap.from(grupo, {
        y: 22,
        opacity: 0,
        duration: 0.5,
        ease: EASE,
        stagger: 0.08,
        scrollTrigger: { trigger: etiqueta, start: "top 88%", once: true }
      });
    });

    /* --- Ficha e funcionalidades (página de projeto) ---
       Itens em cascata curta, mesmo padrão dos cards. */
    [".ficha", ".funcionalidades"].forEach(function (seletor) {
      document.querySelectorAll(seletor).forEach(function (lista) {
        gsap.from(lista.children, {
          y: 20,
          opacity: 0,
          duration: 0.45,
          ease: EASE,
          stagger: 0.07,
          scrollTrigger: { trigger: lista, start: "top 88%", once: true }
        });
      });
    });

    /* --- 3. CONTADORES DE NÚMEROS ---
       Os números do card do hero (5, 2, 3) contam de 0 até o
       valor quando o card entra na tela. O texto final já está
       no HTML: sem animação, o número certo já aparece.
       Só o número conta; o sufixo verde ("no ar", "sistemas")
       fica parado. */
    document.querySelectorAll(".numeros-item strong").forEach(function (forte) {
      var noTexto = forte.firstChild; // ex.: "5", "2 ", "3 "
      if (!noTexto || noTexto.nodeType !== 3) return;
      var alvo = parseInt(noTexto.nodeValue, 10);
      if (isNaN(alvo)) return;
      // Só começa a contar quando entra na tela: até lá, o
      // número final do HTML continua aparecendo (nada de "0"
      // parado esperando rolagem).
      ScrollTrigger.create({
        trigger: forte,
        start: "top 92%",
        once: true,
        onEnter: function () {
          var contador = { valor: 0 };
          gsap.to(contador, {
            valor: alvo,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: function () {
              // Mantém o espaço antes do sufixo, se existir
              noTexto.nodeValue = Math.round(contador.valor) +
                (forte.querySelector("span") ? " " : "");
            }
          });
        }
      });
    });
  }

  /* ---------- 2b. ANIMAÇÃO DE RESERVA (sem GSAP) ----------
     Se os arquivos do GSAP falharem por algum motivo, volta o
     comportamento antigo: .revelar aparece ao entrar na tela
     via IntersectionObserver + transição no CSS. O conteúdo
     nunca fica escondido esperando animação. */
  function animarReserva() {
    var elementos = document.querySelectorAll(".revelar");
    if (!("IntersectionObserver" in window)) return; // tudo visível direto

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

  /* ---------- 4. ANO AUTOMÁTICO NO RODAPÉ ----------
     Procura <span id="ano"></span> e coloca o ano atual.
     Assim nunca precisa lembrar de atualizar na virada do ano. */
  var ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
});
