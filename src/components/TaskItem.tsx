import type {Task} from "../models/Task.ts";

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function TaskItem({task, onToggle, onDelete}: TaskItemProps) {
    return (
        <li className={`task-item ${task.completed ? "completed" : ""}`}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}

                aria-label={`Marquer "${task.title}" comme ${task.completed ? "active" : "terminée"}`}
            />
            <span className="task-title">{task.title}</span>

            <button
                className="btn btn-delete"
                onClick={() => onDelete(task.id)}
                aria-label={`Supprimer "${task.title}"`}>
                x
            </button>
        </li>
    );
}

export default TaskItem;