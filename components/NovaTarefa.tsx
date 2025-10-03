'use client';

import { useState, FormEvent } from 'react';
import type { Task } from '@/data/tasks';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';


function genId() {
  const g = globalThis as any;
  if (g?.crypto?.randomUUID) return g.crypto.randomUUID();
 
  return `id_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
}

type Props = { initialTasks: Task[] };

export default function NovaTarefa({ initialTasks }: Props) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [titulo, setTitulo] = useState('');
  const { total, pendentes, concluidas } = useContadorDeTarefas(tasks);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const value = titulo.trim();
    if (!value) return;
    setTasks(prev => [...prev, { id: genId(), titulo: value, done: false }]); // ⬅️ usa genId()
    setTitulo('');
  }

  return (
    <section>
      <h2>Gerenciar Tarefas</h2>

      <form onSubmit={handleSubmit} aria-label="form-nova-tarefa">
        <input
          aria-label="input-nova-tarefa"
          placeholder="Digite a nova tarefa"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <button type="submit" disabled={!titulo.trim()}>
          Adicionar
        </button>
      </form>

      <div aria-label="contador">
        Total: {total} | Pendentes: {pendentes} | Concluídas: {concluidas}
      </div>

      <ul aria-label="lista-tarefas">
        {tasks.map(t => (
          <li key={t.id}>
            <span>{t.titulo}</span> {t.done ? '✅' : '⏳'}
          </li>
        ))}
      </ul>
    </section>
  );
}
