# ToDo App — EBAC (Next.js 15 + App Router + Jest)

Aplicação simples de **listagem e adição de tarefas** com:
- Server Component em `app/page.tsx` (carrega tarefas de um "fake API")
- Client Component `<NovaTarefa />` (formulário controlado para adicionar)
- Hook `useContadorDeTarefas` (conta total/pendentes/concluídas)
- Testes com Jest + Testing Library (componentes, hooks e página)

## Requisitos
- Node 18+
- npm 9+

## Instalação
```bash
npm install
dev (npm run dev)

## Testes
(npm test, npx jest --coverage).

Nota: “API simulada via Promise.resolve() em data/tasks.ts”.
Nota: “Fallback para crypto.randomUUID em ambiente de teste”.