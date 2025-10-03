export type Task = { id: string; titulo: string; done?: boolean };

const initialTasks: Task[] = [
  { id: '1', titulo: 'Orientação Pedagógica', done: false },
  { id: '2', titulo: 'Feedback dos professores', done: true }
];

export async function fetchTasks(): Promise<Task[]> {
  
  return Promise.resolve(initialTasks);
}
