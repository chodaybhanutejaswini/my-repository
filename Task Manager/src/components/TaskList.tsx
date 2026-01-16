import { useState } from "react";
import type { Task } from "../Types/Task";
import TaskItem from "./TaskItem";

interface Props {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, title: string) => void;
}

export default function TaskList({ tasks, ...actions }: Props) {
    const [openInProgress, setOpenInProgress] = useState(true);
    const [openCompleted, setOpenCompleted] = useState(false);

    const inProgressTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    return (
        <div className="task-list">

            {/* IN PROGRESS SECTION */}
            <div className="task-section">
                <div
                    className="task-section-header"
                    onClick={() => setOpenInProgress(prev => !prev)}
                >
                    <span>In Progress ({inProgressTasks.length})</span>
                    <span>{openInProgress ? "▲" : "▼"}</span>
                </div>

                {openInProgress && (
                    <div className="task-section-content">
                        {inProgressTasks.map(task => (
                            <TaskItem key={task.id} task={task} {...actions} />
                        ))}
                    </div>
                )}
            </div>

            {/* COMPLETED SECTION */}
            <div className="task-section">
                <div
                    className="task-section-header"
                    onClick={() => setOpenCompleted(prev => !prev)}
                >
                    <span>Completed ({completedTasks.length})</span>
                    <span>{openCompleted ? "▲" : "▼"}</span>
                </div>

                {openCompleted && (
                    <div className="task-section-content">
                        {completedTasks.map(task => (
                            <TaskItem key={task.id} task={task} {...actions} />
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}
