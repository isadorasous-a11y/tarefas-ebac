import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

const seed = [
  { id: '1', titulo: 'Item A', done: false },
  { id: '2', titulo: 'Item B', done: true },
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

  test('não adiciona quando só espaços (fluxo de retorno antecipado)', () => {
    render(<NovaTarefa initialTasks={seed} />);
    const input = screen.getByLabelText('input-nova-tarefa');
    const form = screen.getByLabelText('form-nova-tarefa');

    fireEvent.change(input, { target: { value: '   ' } });
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeDisabled();

    fireEvent.submit(form);

    expect(screen.getByLabelText('lista-tarefas').children.length).toBe(seed.length);
    expect(screen.getByLabelText('contador')).toHaveTextContent('Total: 2');
  });

  test('limpa o input e volta a desabilitar o botão após adicionar', () => {
    render(<NovaTarefa initialTasks={seed} />);
    const input = screen.getByLabelText('input-nova-tarefa') as HTMLInputElement;
    const btn = screen.getByRole('button', { name: /adicionar/i });
    const form = screen.getByLabelText('form-nova-tarefa');

    fireEvent.change(input, { target: { value: 'Tarefa X' } });
    expect(btn).not.toBeDisabled();

    fireEvent.submit(form);

    expect(input.value).toBe('');
    expect(btn).toBeDisabled();
  });
});
