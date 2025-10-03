import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

const seed = [
  { id: '1', titulo: 'Item A', done: false },
  { id: '2', titulo: 'Item B', done: true }
];

describe('<NovaTarefa />', () => {
  test('renderiza input, botão e contador', () => {
    render(<NovaTarefa initialTasks={seed} />);
    expect(screen.getByLabelText('input-nova-tarefa')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument();
    expect(screen.getByLabelText('contador')).toHaveTextContent('Total: 2');
  });

  test('validação: botão desabilita quando input vazio', () => {
    render(<NovaTarefa initialTasks={seed} />);
    const btn = screen.getByRole('button', { name: /adicionar/i });
    expect(btn).toBeDisabled();
  });

  test('submete e adiciona nova tarefa', () => {
    render(<NovaTarefa initialTasks={seed} />);
    const input = screen.getByLabelText('input-nova-tarefa');
    const btn = screen.getByRole('button', { name: /adicionar/i });
    fireEvent.change(input, { target: { value: 'Nova tarefa' } });
    expect(btn).not.toBeDisabled();

    const form = screen.getByLabelText('form-nova-tarefa');
    fireEvent.submit(form);

    const lista = screen.getByLabelText('lista-tarefas');
    expect(lista).toHaveTextContent('Nova tarefa');
    expect(screen.getByLabelText('contador')).toHaveTextContent('Total: 3');
  });
});
