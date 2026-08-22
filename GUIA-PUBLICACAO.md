# 📘 Guia de Publicação — Engineering Logbook

Guia passo a passo para você adicionar, editar e gerenciar conteúdos e dossiês no blog.

---

## 📂 Onde ficam os artigos?

Todos os artigos ficam localizados na pasta:
```
src/content/blog/
```

Cada artigo é um arquivo individual com extensão `.mdx` ou `.md`.
O nome do arquivo define automaticamente a URL do post:
- `src/content/blog/meu-novo-projeto.mdx` ➔ `/blog/meu-novo-projeto/`

---

## ✍️ Passo a Passo para Criar um Novo Dossiê

### 1. Criar o arquivo
Crie um novo arquivo dentro de `src/content/blog/` (ex: `nix-lens-analisador.mdx`).

### 2. Definir o Frontmatter (Cabeçalho Obrigatório)
No topo do arquivo, adicione o bloco delimitado por `---`:

```yaml
---
title: "Título do Seu Artigo"
description: "Resumo executivo de 1 a 3 frases sobre o que o artigo aborda."
pubDate: 2026-08-22
tags: ["rust", "tui", "nixos", "performance"]
featured: false      # true para destacar no topo da página inicial
draft: false         # true para manter como rascunho (oculto no build final)
author: "Lucas Damasceno"
---
```

#### Campos disponíveis no frontmatter:
| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `title` | `string` | Sim | Título principal exibido no artigo e cards |
| `description` | `string` | Sim | Resumo para cards, SEO e meta tags |
| `pubDate` | `YYYY-MM-DD` | Sim | Data de publicação |
| `tags` | `array` | Sim | Lista de tags (ex: `["rust", "cli", "systems"]`) |
| `featured` | `boolean` | Não (default: `false`) | Se `true`, exibe como destaque principal na Home |
| `draft` | `boolean` | Não (default: `false`) | Se `true`, oculta o post do build de produção |
| `author` | `string` | Não (default: `Lucas Damasceno`) | Nome do autor |

---

### 3. Escrever o Conteúdo (Markdown + MDX)

Você pode usar toda a sintaxe padrão do Markdown:

#### Títulos de Seção (Geram o Sumário / TOC automaticamente):
```markdown
## 1. Visão Geral da Arquitetura
### 1.1 Decisões de Design
## 2. Benchmarks e Métricas
```

#### Blocos de Código com Syntax Highlighting e Botão de Copiar:
````markdown
```rust
fn main() {
    println!("Dossiê de alta performance");
}
```
````

---

## ⚡ Automações Integradas (Você não precisa configurar nada manual):

- ⏱️ **Tempo de Leitura:** Calculado automaticamente a partir do tamanho do texto.
- 📑 **Sumário (Table of Contents):** Criado e atualizado sozinho com base nas tags `##` e `###`.
- 🔍 **Busca em Tempo Real (`⌘K`):** O artigo é indexado imediatamente.
- 🏷️ **Taxonomia:** As tags adicionadas aparecem automaticamente em `/tags` e no filtro interativo.
- 📡 **RSS Feed:** O arquivo `/rss.xml` é regenerado automaticamente.

---

## 🛠️ Comandos de Desenvolvimento e Build

```bash
# Rodar servidor local de desenvolvimento (com hot-reload)
npm run dev

# Compilar para produção estática (gera a pasta dist/)
npm run build

# Pré-visualizar localmente os arquivos compilados de produção
npm run preview
```
