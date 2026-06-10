import type {Task, Filter} from "../models/Task.ts";

export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function filterTasks(tasks: Task[], filter: Filter): Task[] {
    switch (filter) {
        case "active":
            return tasks.filter((task) => !task.completed);
        case "completed":
           return tasks.filter((task) => task.completed);
        case "all":
        default:
           return tasks;
    }
}

export function countActiveTasks(tasks: Task[]): number {
    return tasks.filter((task) => !task.completed).length;
}

export function formatDate(timestamp: number): string {
    return new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(timestamp));
}