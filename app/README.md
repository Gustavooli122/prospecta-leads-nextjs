# Prospecta — projeto Next.js integrado

Este pacote reúne a landing page e o painel interno do Prospecta no mesmo projeto Next.js, usando JavaScript, React, Tailwind CSS 4 e Lucide React.

## Rotas

- `/` — landing page com apresentação e telas demonstrativas de login/cadastro.
- `/dashboard` — painel de prospecção convertido do segundo HTML.

Os botões de demonstração e o fluxo de autenticação demonstrativo levam para `/dashboard`.

## Estrutura

```text
app/
  layout.jsx
  page.jsx
  globals.css
  dashboard/
    page.jsx
components/
  Header.jsx
  Hero.jsx
  Sections.jsx
  Footer.jsx
  Auth.jsx
lib/
  prospecta.js
```

## Instalação

Use Node.js compatível com a versão do Next instalada no seu ambiente. Na pasta do projeto:

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Se você já tem um projeto Next.js criado, copie a pasta `components/`, o arquivo `lib/prospecta.js`, a rota `app/dashboard/` e as alterações de `app/globals.css`. Mantenha seu `app/layout.jsx` existente e importe nele o `globals.css`. Confira também o `package.json` e instale as dependências que estiverem faltando.

## Recursos do painel

- Dashboard com indicadores da lista ativa.
- Listas / workspaces separados.
- Busca e filtros por categoria, localização, avaliação, presença digital e status.
- Paginação e visualização responsiva de leads.
- Funil Kanban com sete etapas e alteração do status.
- Drawer com detalhes da empresa, horário de funcionamento, anotações, histórico e gerador de mensagens para WhatsApp.
- Biblioteca de scripts com criação, edição, exclusão e seleção do script ativo.
- Importação de arquivos CSV e JSON, além de colar os dados no campo de texto.
- Exportação dos leads filtrados em CSV.
- Dados de exemplo para testar a aplicação.
- Armazenamento local pelo `localStorage`.

## Importação

O painel aceita JSON em array ou em objetos com listas dentro de chaves comuns como `results`, `data`, `leads`, `places`, `items`, `businesses` e `records`. Também aceita CSV com cabeçalhos na primeira linha. A leitura de CSV usa Papa Parse.

## Limitações desta versão

Este é um MVP local. As listas e os leads ficam no `localStorage` do navegador em que foram criados. Não há API, banco de dados, sincronização entre dispositivos ou autenticação real. O login/cadastro atual apenas simula uma sessão no navegador; proteja a rota e implemente autenticação no servidor antes de usar com clientes ou dados reais.
