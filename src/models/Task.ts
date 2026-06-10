export interface Task {
    id: string;
    title: string;
    completed: boolean;
    createdAt: number;
}

export type Filter = 'all' | 'active' | 'completed';

export type TaskUpdate = Partial<Omit<Task, "id" | "createdAt">>;

export type TaskSummary = Pick<Task, "id" | "title" | "completed">;