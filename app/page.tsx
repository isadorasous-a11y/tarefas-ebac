import { fetchTasks } from '@/data/tasks';
import NovaTarefa from '@/components/NovaTarefa';

export default async function Page() {
  const tasks = await fetchTasks();

  return (
    <main>
      <h1>Lista de Tarefas</h1>

      <section>
        <h2>Carregadas do “fake API”</h2>
        <ul aria-label="lista-tarefas-server">
          {tasks.map(t => (
            <li key={t.id}>
              <span>{t.titulo}</span> {t.done ? '✅' : '⏳'}
            </li>
          ))}
        </ul>
      </section>

      <NovaTarefa initialTasks={tasks} />
    </main>
  );
}
