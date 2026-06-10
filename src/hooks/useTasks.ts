import {useCallback} from "react"
import useLocalStorage from "./useLocalStorage.ts";
import {filterTasks, generateId} from "../utils/helpers.ts";
import type {Task, Filter, TaskUpdate } from "../models/Task.ts";
function useTasks() {
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
    const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");

    const  addTask = useCallback((title: string) => {
        const trimmed = title.trim()
        if(!trimmed) return;

        const newTask: Task = {
            id:generateId(),
            title: trimmed,
            completed: false,
            createdAt: Date.now()
        };

        setTasks((prev) => [newTask, ...prev]);
        }, [setTasks]);

    const toggleTask = useCallback((id: string): void => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? {...task, completed: !task.completed} : task
            )
        );
    }, [setTasks]);

    const deleteTask = useCallback((id: string): void => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    }, [setTasks]);

    const updateTask= useCallback((id:string, updates: TaskUpdate) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? {...task, ...updates} : task
            )
        );
    }, [setTasks]);

    const clearCompleted = useCallback((): void => {
        setTasks((prev) => prev.filter((task) => !task.completed));
    }, [setTasks]);

    const filteredTasks = filterTasks(tasks, filter);

    return {
        // State
        tasks,
        filteredTasks,
        filter,
        // Actions
        addTask,
        toggleTask,
        deleteTask,
        updateTask,
        clearCompleted,
        setFilter,
    }
}

export default useTasks;