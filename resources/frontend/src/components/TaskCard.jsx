
import { CalendarDays, Pencil, Trash2 } from "lucide-react";

const statuses = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
    return (
        <article className="task-card">
            <div className="task-card-top">
                <span className="category-badge">
                    {task.category?.name}
                </span>

                <select
                    value={task.status}
                    onChange={(e) =>
                        onStatusChange(task.id, e.target.value)
                    }
                    aria-label="Change task status"
                    className={`status ${task.status}`}
                >
                    {Object.entries(statuses).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>

            <h3>{task.title}</h3>

            <p className="task-description">
                {task.description || "No description provided."}
            </p>

            <div className="task-card-footer">
                <span>
                    <CalendarDays size={15} />
                    {task.due_date
                        ? String(task.due_date).slice(0, 10)
                        : "No due date"}
                </span>

                <div className="task-actions">
                    <button onClick={() => onEdit(task)} aria-label="Edit task">
                        <Pencil size={17} />
                    </button>

                    <button
                        onClick={() => onDelete(task)}
                        aria-label="Delete task"
                    >
                        <Trash2 size={17} />
                    </button>
                </div>
            </div>
        </article>
    );
}
