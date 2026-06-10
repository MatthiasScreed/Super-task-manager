import {useState} from "react";

interface TaskFormProps {
    onAdd: (title: string) => void;
}

function TaskForm({onAdd}: TaskFormProps) {

    const [title, setTitle] = useState<string>("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) : void {
        e.preventDefault();
        if(!title) return;
        onAdd(title);
        setTitle("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input"
                placeholder="Ajouter une tâche..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
            />
            <button type="submit" className="btn btn-primary">
                Ajouter
            </button>
        </form>
    );
}
export default TaskForm;