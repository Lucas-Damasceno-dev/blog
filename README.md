# Blog Técnico — Lucas Damasceno

Blog técnico pessoal de alta performance focado em engenharia de software, sistemas distribuídos, ferramentas de terminal (CLI/TUI em Go/Rust), pipelines de agentes de IA (LangGraph) e arquiteturas modernas.

## 🚀 Tecnologias

- **[Astro v5](https://astro.build/)**: Renderização estática ultrarrápida com Content Layer tipado.
- **[Tailwind CSS v4](https://tailwindcss.com/)**: Estilização moderna via plugin Vite `@tailwindcss/vite` e tipografia técnica com `@tailwindcss/typography`.
- **[MDX](https://mdxjs.com/)**: Escrita flexível combinando Markdown com componentes interativos.
- **[Shiki](https://shiki.style/)**: Syntax highlighting server-side com tema Tokyo Night e botão de cópia com um clique.
- **Busca em tempo real**: Modal de busca instantânea no cliente por título, descrição e tags (atalho `⌘K` / `Ctrl+K`).
- **RSS & Sitemap**: Feed RSS 2.0 em `/rss.xml` e sitemap XML para SEO.

## 📁 Estrutura de Pastas

```
web/blog/
├── src/
│   ├── components/       # Header, Footer, PostCard, TOC, SearchModal, ThemeToggle...
│   ├── content/
│   │   └── blog/         # Artigos técnicos em .mdx e .md
│   ├── layouts/          # BaseLayout e BlogPostLayout
│   ├── pages/            # Rotas estáticas: index, /blog, /tags, /about, rss.xml
│   ├── styles/           # global.css (Tailwind 4 + Glassmorphism + Cores)
│   └── utils/            # formatadores de data e estimativa de leitura
├── astro.config.mjs      # Configurações do Astro, MDX, Sitemap e Tailwind
└── package.json
```

## 🛠️ Comandos

```bash
# Iniciar servidor de desenvolvimento local
npm run dev

# Compilar para produção (gera arquivos estáticos em dist/)
npm run build

# Pré-visualizar o build de produção localmente
npm run preview
```

## ✍️ Como Escrever um Novo Post

Basta criar um arquivo `.mdx` ou `.md` dentro de `src/content/blog/` com o frontmatter obrigatório:

```yaml
---
title: "Título do Artigo"
description: "Breve resumo sobre o conteúdo do artigo."
pubDate: 2026-08-22
tags: ["go", "rust", "ai", "web"]
featured: false
author: "Lucas Damasceno"
---

Seu conteúdo em Markdown aqui...
```
