# Andrade Vixtor — site de portfólio

Site de apresentação da **Andrade Vixtor** (Victor Andrade): quem ele é,
serviços, projetos, planos e contato. HTML, CSS e JavaScript puros,
sem framework — do jeito que o Victor sempre construiu.

> **WEBSITES • DIGITAL PRODUCTS • AUTOMATION**
> Identidade: preto `#050505`, electric lime `#C6FF00`, branco `#FFFFFF`,
> grafite `#111111`. Símbolo `<AV>` em quadrado arredondado.

## Estrutura de pastas

```
site/
├── index.html                  ← página inicial (hero, sobre, serviços,
│                                  projetos, planos, contato)
├── projetos/                   ← uma página por projeto
│   ├── adriana-andrade-sampaio.html   (site institucional, no ar)
│   ├── nossa-historia.html            (produto digital, demo no ar)
│   ├── your-best-barber.html          (demo fictícia — agendamento)
│   ├── brasa-e-pao.html               (demo fictícia — pedidos)
│   └── studio-fit-bronze.html         (demo fictícia — captação/agendamento)
├── assets/
│   ├── css/
│   │   └── style.css           ← TODOS os estilos do site (comentado por seções)
│   ├── js/
│   │   └── main.js             ← menu mobile, animações de entrada, ano do rodapé
│   └── img/
│       └── README.txt          ← onde entram logo vetorizada e imagens
└── README.md                   ← este arquivo
```

## Como editar

- **Textos:** direto no HTML de cada página. Tudo comentado em pt-BR,
  com marcadores de seção (`<!-- ===== PLANOS ===== -->` etc.).
- **Preços:** seção `PLANOS` do `index.html`.
- **Cores/fontes:** variáveis no topo do `assets/css/style.css` (`:root`).
  Mudou ali, muda no site inteiro.
- **WhatsApp:** procure por `TROCAR PELO WHATSAPP` nos arquivos e
  substitua `5521999999999` pelo número real (formato `55 + DDD + número`).
- **Novo projeto:** copie um arquivo de `projetos/`, troque os textos,
  e adicione um card novo na seção `PROJETOS` do `index.html`
  (copie um card existente e ajuste o `href`).
- **Logo vetorizada:** salve como `assets/img/logo.svg` e siga o passo a
  passo em `assets/img/README.txt`. Enquanto isso, o símbolo `<AV>` é
  SVG inline no cabeçalho/rodapé de cada página.

## Observação sobre as demos

Your Best Barber, Brasa & Pão e Studio Fit & Bronze são
**demonstrações fictícias** (nomes e dados inventados), criadas para
mostrar os sistemas funcionando. Isso está escrito nas páginas delas.

## Como publicar (GitHub + Netlify)

1. Criar o repositório no GitHub (ex.: `andrade-vixtor-site`) e subir
   **o conteúdo desta pasta `site/`** (o `index.html` na raiz do repo).
2. No Netlify: *Add new site → Import an existing project → GitHub*,
   escolher o repositório. Sem comando de build; pasta de publicação = raiz.
3. Cada `git push` na branch principal republica automaticamente.
4. Quando registrar o domínio `andradevixtor.com.br`, apontar no
   Netlify em *Domain management* e desligar o selo "Powered by Netlify"
   nas configurações do projeto.

## Para testar localmente

Abra o `index.html` no navegador, ou rode um servidor simples na pasta:

```bash
cd site
python3 -m http.server 8000
# depois abra http://localhost:8000
```
