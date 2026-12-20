# FORJA FITNESS

Landing page premium para **FORJA FITNESS** — academia **fictícia** criada
exclusivamente como projeto de portfólio de desenvolvimento web.

![FORJA FITNESS preview](./.screenshots/full-final.png)

---

## Aviso importante

FORJA FITNESS **não é uma empresa real**. Toda a identidade visual, os valores,
os planos, os textos e as modalidades são **demonstrativos**. O projeto não tem
qualquer vínculo com academias existentes. Nenhum logotipo, nome de prestador
ou foto proprietária de terceiros foi utilizado.

As fotografias são do [Unsplash](https://unsplash.com) sob a Licença Unsplash —
veja [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md) para a lista completa de autores
e links oficiais.

---

## Stack

- [Vite](https://vite.dev/) 8
- [React](https://react.dev/) 19 + TypeScript 6
- [Tailwind CSS](https://tailwindcss.com/) 4 (via `@tailwindcss/vite`)
- [Motion for React](https://motion.dev/) (pacote `motion`)
- [Lucide React](https://lucide.dev/) (ícones)
- `oxlint` para lint estático

### Dependências instaladas

```
react           ^19.2.8
react-dom       ^19.2.8
tailwindcss     ^4.3.3
@tailwindcss/vite ^4.3.3
motion          ^14.2.0
lucide-react    ^1.57.0
```

---

## Rodando localmente

Pré-requisitos: **Node.js ≥ 20** e **npm**. Testado em Node 22.14.0 e npm 11.6.2.

```bash
cd forja-fitness
npm install
npm run dev          # servidor de desenvolvimento com HMR
# ou
npm run build        # type-check + build de produção -> dist/
npm run preview      # serve o build de produção localmente
npm run lint         # oxlint
```

A versão de desenvolvimento sobe por padrão em `http://localhost:5173` e o
preview em `http://localhost:4173`.

### Baixar as imagens (opcional)

Se o diretório `public/images/` estiver vazio, basta rodar:

```bash
node scripts/download-images.mjs
```

O script busca cada foto no CDN público do Unsplash e grava em
`public/images/`. Os créditos ficam em [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md).

---

## Estrutura

```
forja-fitness/
├── IMAGE_SOURCES.md          # autores, links e licença das fotos
├── index.html                # metadata e fontes locais (public/fonts)
├── public/
│   ├── favicon.svg           # favicon original
│   └── images/               # fotos licenciadas (download via script)
├── scripts/
│   └── download-images.mjs   # downloader das fotos
├── src/
│   ├── App.tsx               # composição das seções
│   ├── data.ts               # dados demonstrativos (modalidades, planos, FAQ)
│   ├── index.css             # tokens Tailwind v4 + utilitários
│   ├── main.tsx              # bootstrap React
│   └── components/
│       ├── Faq.tsx
│       ├── Features.tsx
│       ├── FinalCta.tsx      # chamada final + formulário local demonstrativo
│       ├── Footer.tsx
│       ├── Gallery.tsx
│       ├── Hero.tsx
│       ├── IdentityStrip.tsx # marquee tipográfico
│       ├── Logo.tsx
│       ├── Modalities.tsx
│       ├── Navbar.tsx
│       ├── Plans.tsx
│       ├── Reveal.tsx        # fade-up on scroll (respeita reduced-motion)
│       └── SectionHeading.tsx
```

---

## Acessibilidade & performance

- HTML semântico com `<section>`, `<nav>`, `<header>`, `<main>`, `<footer>`.
- Textos alternativos em todas as imagens de conteúdo.
- Navegação por teclado com estados de foco visíveis (anel lime).
- Pulo para o conteúdo (`Pular para o conteúdo`) escondido até receber foco.
- Formulário com `label`, `aria-invalid` e `aria-describedby` nos erros.
- FAQ expansível com `aria-expanded` / `aria-controls`.
- Marquee da seção de identidade respeita `prefers-reduced-motion` (desliga).
- Imagens com `width`/`height` para evitar CLS, `loading="lazy"` abaixo da dobra
  e `fetchpriority="high"` no hero.

Build final: **~393 KB JS (124 KB gzip)**, **~36 KB CSS (7 KB gzip)**, **~1.4 KB HTML**.

---

## Deploy na Vercel

A estrutura é 100% estática (Vite + SPA simples). A Vercel detecta
automaticamente o framework Vite.

### Opção A — via painel web (recomendado para publicação sem CLI)

1. Faça push do projeto para um repositório Git (GitHub, GitLab ou Bitbucket).
2. Em <https://vercel.com/new>, importe o repositório.
3. A Vercel vai preencher:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Clique em **Deploy**. Em 1–2 minutos a URL `*.vercel.app` fica pronta.

### Opção B — via CLI

```bash
npx vercel         # login interativo
npx vercel --prod  # publicação de produção
```

A primeira execução pede autenticação (abre uma URL no navegador). **Não cole
tokens em texto plano** — o fluxo oficial do CLI já cuida disso.

> Observação: a Vercel oferece **plano gratuito** para projetos pessoais com
> limites próprios de uso. Confira os termos atuais em
> <https://vercel.com/pricing> antes de publicar — a disponibilidade e os
> limites podem mudar.

---

## Scripts úteis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Dev server com HMR |
| `npm run build` | `tsc -b && vite build` → `dist/` |
| `npm run preview` | Serve a build de produção |
| `npm run lint` | Lint com oxlint |
| `node scripts/download-images.mjs` | Baixa as fotos Unsplash para `public/images/` |

---

## Licença

- **Código próprio:** © Lucas Rafael Vilela — **todos os direitos reservados**. O código pode ser lido como
  demonstração de portfólio, mas não há licença de uso, cópia ou redistribuição.
- **Bibliotecas de terceiros:** licenças MIT, ISC e 0BSD; textos integrais em `public/THIRD_PARTY_NOTICES.txt`
  (acompanha o build).
- **Fontes (Anton e Inter):** SIL Open Font License 1.1; servidas localmente a partir de `public/fonts/`, com o texto de
  cada licença em `public/fonts/OFL-*.txt`. O site não faz requisições ao Google Fonts.
- **Fotografias:** Licença Unsplash (autores e páginas em `IMAGE_SOURCES.md`); não são cobertas pelos direitos do
  código.
- **Marca FORJA FITNESS:** fictícia, criada para portfólio, sem representação comercial.

## Capturas (versão revisada, branch `portfolio`)

| Celular (375 px) | Tablet (768 px) | Desktop (1440 px) |
|---|---|---|
| ![375](docs/screenshots/375_inicio.png) | ![768](docs/screenshots/768_inicio.png) | ![1440](docs/screenshots/1440_inicio.png) |

> **Demonstração própria.** Marca fictícia, criada para portfólio. Nenhum serviço é prestado e nenhum dado é enviado para servidor.
