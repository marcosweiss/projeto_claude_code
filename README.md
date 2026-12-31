# 🐾 Projeto Petshop Feliz Aula

Landing page institucional de um petshop, feita com [Next.js](https://nextjs.org) (App Router). É um site de página única, em português, que apresenta os serviços da loja e direciona o visitante para o agendamento pelo WhatsApp.

> O nome do repositório é `projeto_claude_code` e o do pacote é `projeto-1`. O endereço, o telefone e o horário exibidos no site são dados de exemplo.

## Funcionalidades

A página inicial (`app/page.tsx`) é composta por:

| Seção     | Componente                   | Conteúdo                                                    |
| --------- | ---------------------------- | ----------------------------------------------------------- |
| Cabeçalho | `components/site-header.tsx` | Menu fixo com links para as seções e botão "Agendar"        |
| Destaque  | `components/hero.tsx`        | Chamada principal e botões "Agendar banho" e "Ver serviços" |
| Serviços  | `components/services.tsx`    | Banho e tosa, veterinário, hotelzinho, loja e rações        |
| Sobre     | `components/about.tsx`       | Diferenciais do petshop                                     |
| Depoimentos | `app/_components/testimonials/` | Relatos ilustrativos de tutores |
| Contato | `app/_components/contact/` | Endereço, telefone, horário e formulário que abre o WhatsApp |
| Rodapé    | `components/site-footer.tsx` | Direitos reservados                                         |

O layout é responsivo, com navegação por âncoras e rolagem suave. Os componentes são Server Components, exceto o formulário de contato e os primitivos que exigem o navegador. O formulário é validado com Zod e abre o WhatsApp com a mensagem preenchida: nada é armazenado em servidor. O projeto não tem banco de dados nem autenticação.

## Tecnologias

- [Next.js](https://nextjs.org) 16.5.1 (App Router)
- [React](https://react.dev) 19.3.1
- [TypeScript](https://www.typescriptlang.org) 5 em modo `strict`
- [Tailwind CSS](https://tailwindcss.com) 4.3.3, carregado via `@tailwindcss/turbopack`
- [ESLint](https://eslint.org) 10 com `eslint-config-next`
- Fontes Geist e Geist Mono via `next/font`
- [shadcn/ui](https://ui.shadcn.com), [React Hook Form](https://react-hook-form.com) e [Zod](https://zod.dev)

**Previstas nas convenções do projeto, ainda não instaladas:** Supabase.

## Como rodar

Pré-requisitos: Node.js 22.13 ou superior e npm.

```bash
git clone https://github.com/marcosweiss/projeto_claude_code.git
cd projeto_claude_code
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). No momento, nenhuma variável de ambiente é necessária.

## Scripts

| Comando              | Descrição                           |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento         |
| `npm run build`      | Build de produção                   |
| `npm run start`      | Executa o build de produção         |
| `npm run lint`       | Roda o ESLint                       |
| `npm run type-check` | Checagem de tipos (`tsc --noEmit`)  |

Não há testes configurados.

## Estrutura

```
app/            Rota inicial, layout raiz e estilos globais
app/_components/   Depoimentos e contato
app/_data-access/  Dados de depoimentos e contato
components/     Demais seções da landing page
components/ui/  Primitivos do shadcn/ui
hooks/          Hooks reutilizáveis
actions/        Server Actions (vazia)
lib/            Helpers e configurações
types/          Tipos e schemas compartilhados (vazia)
public/         Arquivos estáticos
.claude/        Regras e skills do Claude Code
```

## Identidade visual

As cores e fontes são definidas no bloco `@theme` de `app/globals.css`:

| Token        | Valor     | Uso                  |
| ------------ | --------- | -------------------- |
| `cream`      | `#fff8ee` | Fundo                |
| `brand`      | `#f59e0b` | Botões e destaques   |
| `brand-dark` | `#92400e` | Títulos e hover      |
| `foreground` | `#3b2a1a` | Texto                |

## Configuração do Next.js

O `next.config.ts` habilita `cacheComponents`, `partialPrefetching` e a regra do Turbopack que processa os arquivos CSS com o Tailwind.

Esta versão do Next.js tem mudanças incompatíveis com versões anteriores. Antes de escrever código, consulte a documentação em `node_modules/next/dist/docs/` (veja [`AGENTS.md`](./AGENTS.md)).

## Convenções

As regras completas estão em [`CLAUDE.md`](./CLAUDE.md). Em resumo:

- Server Components por padrão. Use `'use client'` só com hooks, eventos ou APIs do navegador.
- Sem `any` explícito e apenas ES modules.
- Estilos somente com Tailwind.
- Arquivos em kebab-case e componentes em PascalCase.
- Rode `npm run type-check && npm run lint` após uma série de mudanças.
- Branches `feat/`, `fix/` ou `chore/`. Commits em inglês, no imperativo.

## Deploy

O caminho mais simples é a [Vercel](https://vercel.com/new). Veja também a [documentação de deploy do Next.js](https://nextjs.org/docs/app/getting-started/deploying).
