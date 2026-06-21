# Site Interativo — Design System

## Overview
Site estático minimalista com três interações principais: navegação por âncoras, troca de cor de fundo via paleta e formulário de comentários que abre cliente de e-mail. Design moderno, clean e funcional.

## Design Tokens

### Colors
| Token | Value | Usage |
|---|---|---|
| `--bg-default` | `#F8F9FA` | Cor de fundo padrão da página |
| `--bg-dark` | `#0F172A` | Modo escuro |
| `--text-primary` | `#1A1D23` | Títulos e texto principal |
| `--text-secondary` | `#6B7280` | Descrições e labels |
| `--accent` | `#4F46E5` | Botões, links e elementos interativos |
| `--accent-hover` | `#4338CA` | Hover em botões |
| `--surface` | `#FFFFFF` | Cards e navbar |
| `--border` | `#E5E7EB` | Bordas de inputs e cards |

### Typography
| Element | Font | Size | Weight | Line Height |
|---|---|---|---|---|
| Título principal | `Inter` | `3rem` (48px) | 700 | 1.1 |
| Subtítulo | `Inter` | `1.125rem` (18px) | 400 | 1.6 |
| Navbar brand | `Inter` | `1.25rem` (20px) | 600 | 1 |
| Body | `Inter` | `1rem` (16px) | 400 | 1.5 |
| Small / Labels | `Inter` | `0.875rem` (14px) | 500 | 1.4 |

### Spacing
- Page max-width: `1200px`, centered
- Navbar height: `64px`
- Section vertical padding: `80px`
- Card padding: `32px`
- Gap between elements: `24px`

## Dependencies
- lucide-react

## Page: Home

### Section: Navbar
- **Layout**: `fixed top-0 w-full h-16 z-50`, flex row, `justify-between items-center`
- **Container**: `max-w-[1200px] mx-auto px-6`
- **Left**: Brand text **"MeuSite"` — font `text-xl font-semibold`, color `text-primary`
- **Right**: Nav links: Início, Comentários — font `text-sm font-medium`, color `text-secondary`, hover `text-accent`
- **Background**: `bg-surface/80 backdrop-blur-md border-b border-border`
- **Anchor scroll**: smooth scroll to `#inicio` and `#comentarios`

### Section: Hero (`#inicio`)
- **Layout**: `min-h-[70vh] flex flex-col items-center justify-center text-center px-6`
- **Background**: controlled by `pageBgColor` state
- **Content**:
  - Título: "Bem-vindo ao MeuSite" — `text-5xl font-bold text-primary mb-4`
  - Subtítulo: "Um lugar simples para deixar sua opinião." — `text-lg text-secondary max-w-md mx-auto mb-8`
  - Botão de cor: paleta circular, row of 6 color circles (`w-12 h-12 rounded-full border-2 border-transparent hover:border-accent cursor-pointer transition-all`).
    - Colors: `#F8F9FA` (default), `#0F172A` (dark), `#FEF3C7` (warm), `#ECFDF5` (mint), `#EDE9FE` (lavender), `#FCE7F3` (rose)
  - Label: "Escolha uma cor de fundo" — `text-xs text-secondary mt-2`

### Section: Comentários (`#comentarios`)
- **Layout**: `py-20 px-6`, max-width container `max-w-[600px] mx-auto`
- **Background**: inherits `pageBgColor` (same as hero)
- **Card**: `bg-surface rounded-2xl shadow-lg border border-border p-8`
- **Content**:
  - Título: "Deixe seu Comentário" — `text-2xl font-bold text-primary mb-2`
  - Descrição: "Preencha os campos abaixo. Seu comentário será enviado para o nosso e-mail." — `text-sm text-secondary mb-6`
  - **Form** (vertical stack, gap `20px`):
    - **Nome**: `<label>Nome</label>` + `<input type="text">` — `w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all`
    - **E-mail**: `<label>E-mail</label>` + `<input type="email">` — same style
    - **Comentário**: `<label>Comentário</label>` + `<textarea rows="5">` — same style
    - **Submit button**: "Enviar Comentário" — `w-full py-3 bg-accent text-white font-semibold rounded-lg hover:bg-accent-hover transition-colors shadow-md hover:shadow-lg`
  - **Behavior**: On submit, open `mailto:contato@meusite.com?subject=Comentário de {nome}&body={comentario}` via `window.location.href`

### Section: Footer
- **Layout**: `py-6 text-center border-t border-border`
- **Text**: "© 2025 MeuSite. Todos os direitos reservados." — `text-sm text-secondary`

## Global Interactions
- **Anchor scroll**: `scroll-behavior: smooth` on `html`
- **Color change**: Clicking a palette circle updates `pageBgColor` state via `useState`, transitions `background-color 0.4s ease`
- **Form submit**: `mailto:` link opens user's default email client with pre-filled subject and body
- **Responsive**: same layout on mobile, navbar collapses links if needed

## Core Effect
**Color Palette Switcher**  
A row of six circular color swatches. Clicking any circle updates the page's `background-color` via React `useState`. Transition: `background-color 0.4s ease` on the `<body>` or main container.

**Mailto Form**  
On form submission, read `nome`, `email`, and `comentario` from `useState` or `FormData`, then execute `window.location.href = \`mailto:contato@meusite.com?subject=Comentário de ${nome}&body=${comentario}\n\nDe: ${nome} (${email})\``.
