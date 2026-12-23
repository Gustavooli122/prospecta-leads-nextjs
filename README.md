# Prospecta — conversão para Next.js + React

## Estrutura

- `app/page.jsx`: página principal e alternância entre landing page e autenticação.
- `components/Header.jsx`: cabeçalho e menu mobile.
- `components/Hero.jsx`: seção inicial e mockup do painel.
- `components/Sections.jsx`: seções de benefícios, funcionalidades, etapas, planos e FAQ.
- `components/Footer.jsx`: rodapé.
- `components/Auth.jsx`: telas demonstrativas de login e cadastro.
- `app/globals.css`: estilos globais complementares.

## Como integrar

1. Copie `components/` para a pasta `components/` do seu projeto.
2. Copie `app/page.jsx` para `app/page.jsx` (ou adapte se já existir uma página).
3. Adicione o conteúdo de `app/globals.css` ao seu `app/globals.css` atual, preservando o `@import "tailwindcss";`.
4. Instale os ícones: `npm install lucide-react`.

A página usa Tailwind CSS 4 e JavaScript (JSX), sem TypeScript.

## Observações importantes

- O login/cadastro continua sendo demonstrativo: grava uma sessão fictícia em `localStorage` e redireciona para `/prospect.html`. Troque esse fluxo pela autenticação real quando conectar o backend.
- O botão de demonstração aponta para `/prospecta.html`; ajuste o destino se a rota real for diferente.
- O login com Google, recuperação de senha e links legais são apenas interfaces demonstrativas.
- Não há backend nem autenticação real implementados nesta conversão.
