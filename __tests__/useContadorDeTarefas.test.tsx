import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';

const tasks = [
  { id: '1', titulo: 'A', done: false },
  { id: '2', titulo: 'B', done: true },
  { id: '3', titulo: 'C', done: false }
];

describe('useContadorDeTarefas', () => {
  test('retorna totais corretos e reage a mudanças', () => {
    const { result, rerender } = renderHook(({ items }) => useContadorDeTarefas(items), {
      initialProps: { items: tasks }
    });

    expect(result.current.total).toBe(3);
    expect(result.current.pendentes).toBe(2);
    expect(result.current.concluidas).toBe(1);

    const updated = [...tasks];
    updated[0] = { ...updated[0], done: true };
    rerender({ items: updated });

    expect(result.current.total).toBe(3);
    expect(result.current.pendentes).toBe(1);
    expect(result.current.concluidas).toBe(2);
  });
});
