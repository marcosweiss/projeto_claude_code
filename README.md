# projeto-1

Aplicação web construída com [Next.js](https://nextjs.org) (App Router). O projeto está no estágio inicial: a estrutura de pastas e a configuração base estão prontas, mas `app/page.tsx` ainda é a página padrão do `create-next-app`.

## Tech Stack

**Instalado hoje** (`package.json`):

- Next.js 16.5 (App Router, Turbopack) e React 19
- TypeScript 5
- Tailwind CSS 4 (via `@tailwindcss/turbopack`)
- ESLint 10 com `eslint-config-next`
- Fontes Geist e Geist Mono via `next/font`

**Previsto, ainda não instalado** (descrito em `CLAUDE.md`): shadcn/ui, React Hook Form, Zod e Supabase.

## Primeiros passos

Pré-requisito: Node.js compatível com o Next.js 16 e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página atualiza ao editar `app/page.tsx`.

## Scripts

| Comando              | Descrição                                |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento (porta 3000) |
| `npm run build`      | Build de produção                        |
| `npm run start`      | Executa o build de produção              |
| `npm run lint`       | Roda o ESLint                            |
| `npm run type-check` | Checagem de tipos (`tsc --noEmit`)       |

Não há script de testes configurado.

## Estrutura

```
app/            Rotas (App Router), layout raiz e estilos globais
actions/        Server Actions (mutações)
components/     Componentes de feature
components/ui/  Primitivos reutilizáveis (shadcn)
lib/            Helpers, clients e configurações
types/          Tipos globais e schemas Zod compartilhados
public/         Arquivos estáticos
```

`actions/`, `components/ui/`, `lib/` e `types/` ainda estão vazias (só contêm `.gitkeep`).

## Configuração do Next.js

`next.config.ts` habilita:

- `cacheComponents` e `partialPrefetching`
- Regra do Turbopack para processar `*.css` com `@tailwindcss/turbopack`

Esta versão do Next.js tem mudanças incompatíveis com versões anteriores. Antes de escrever código, consulte a documentação local em `node_modules/next/dist/docs/` (veja `AGENTS.md`).

## Convenções

As regras completas estão em [`CLAUDE.md`](./CLAUDE.md). Em resumo:

- Server Components por padrão. Use `'use client'` só com hooks, eventos ou APIs do browser.
- Mutações via Server Actions em `actions/`. Nunca acesse o banco direto de Client Components.
- Sem `any` explícito (use `unknown` com type guard). Apenas ES modules.
- Apenas Tailwind para estilos.
- Arquivos em kebab-case e componentes em PascalCase.
- Variáveis `NEXT_PUBLIC_*` só para valores seguros no client. Segredos ficam em Server Actions ou Route Handlers.
- Antes de concluir uma série de mudanças, rode `npm run type-check && npm run lint`.
- Branches `feat/`, `fix/` ou `chore/` + descrição em kebab-case. Commits em inglês, no imperativo.

## Variáveis de ambiente

Ainda não há `.env.example` nem `.env.local`. Quando existir um `.env.example`, copie-o para `.env.local` ao clonar o projeto.

## Deploy

O caminho mais simples é a [Vercel](https://vercel.com/new). Veja também a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying).
