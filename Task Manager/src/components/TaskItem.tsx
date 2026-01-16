import { useState } from "react";
import type { Task } from "../Types/Task";

interface Props {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, title: string) => void;
}

export default function TaskItem({
    task,
    onToggle,
    onDelete,
    onEdit
}: Props) {
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState(task.title);

    const save = () => {
        if (!value.trim()) return;
        onEdit(task.id, value);
        setEditing(false);
    };

    return (
        <div className="task-item">
            {/* LEFT SIDE */}
            <div className="task-actions">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                />
                <span
                    className={`task-status ${task.completed ? "completed" : "in-progress"
                        }`}
                >
                    {task.completed ? "Completed" : "In Progress"}
                </span>



            </div>
            {/* RIGHT SIDE */}
            <div className="task-left">

                <div>
                    {editing ? (
                        <input
                            className="edit-input"
                            value={value}
                            onChange={e => setValue(e.target.value)}
                            onBlur={save}
                            autoFocus
                        />
                    ) : (
                        <h4
                            className={`task-title ${task.completed ? "completed-text" : ""
                                }`}
                        >
                            {task.title}
                        </h4>
                    )}
                </div>
                <div>
                    <button onClick={() => setEditing(true)}>✏</button>
                    <button onClick={() => onDelete(task.id)}>❌</button>
                </div>



            </div>

        </div>
    );
}
