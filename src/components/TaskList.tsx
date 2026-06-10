import TaskItem from "./TaskItem";
import type { Task} from "../models/Task.ts";

interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function TaskList({tasks, onToggle, onDelete}: TaskListProps) {

    if(tasks.length === 0) {
        return (
            <div className="task-empty">
                <span>Aucune tâche ici</span>
            </div>
        );
    }

    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
                ))}
        </ul>
    );
}

export default TaskList;