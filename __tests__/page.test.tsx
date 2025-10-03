import { render, screen } from '@testing-library/react';
import Page from '@/app/page';

describe('Página / (Server Component)', () => {
  test('renderiza a lista inicial de tarefas do "fake API"', async () => {
    const jsx = await Page(); // Server Component é async
    render(jsx);

    const lista = screen.getByLabelText('lista-tarefas-server');
    expect(lista).toBeInTheDocument();
    expect(lista.children.length).toBeGreaterThan(0);
    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument();
  });
});
