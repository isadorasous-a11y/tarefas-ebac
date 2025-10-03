import { useMemo } from 'react';
import type { Task } from '@/data/tasks';

export function useContadorDeTarefas(tasks: Task[]) {
  const total = useMemo(() => tasks.length, [tasks]);
  const pendentes = useMemo(() => tasks.filter(t => !t.done).length, [tasks]);
  const concluidas = useMemo(() => tasks.filter(t => t.done).length, [tasks]);
  return { total, pendentes, concluidas };
}
