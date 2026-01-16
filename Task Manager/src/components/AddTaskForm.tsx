import { useState } from "react";


interface Props {
    onAdd: (title: string) => void;
}


export default function AddTaskForm({ onAdd }: Props) {
    const [value, setValue] = useState("");
    const submit = () => {
        if (!value.trim()) return;
        onAdd(value);
        setValue("");
    };
    return (
        <div className="add-task">
            <input className="task-input"
                value={value}
                onChange={e => setValue(e.target.value)}
                placeholder="Add task"
            />
            <button className="add-btn" onClick={submit}>Add</button>
        </div>
    );
}