
import { useEffect, useState } from "react";
import { createTask, updateTask } from "../api/taskApi";

const initialForm = {
    title: "",
    description: "",
    category_id: "",
    status: "pending",
    due_date: "",
};

export default function TaskModal({
    task,
    categories,
    onClose,
    onSaved,
}) {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (task) {
            setForm({
                title: task.title || "",
                description: task.description || "",
                category_id: String(task.category_id),
                status: task.status,
                due_date: task.due_date
                    ? String(task.due_date).slice(0, 10)
                    : "",
            });
        } else {
            setForm(initialForm);
        }
    }, [task]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setError("");

        try {
            const payload = {
                ...form,
                category_id: Number(form.category_id),
                description: form.description || null,
                due_date: form.due_date || null,
            };

            if (task) {
                await updateTask(task.id, payload);
            } else {
                await createTask(payload);
            }

            await onSaved();
        } catch (err) {
            setErrors(err.response?.data?.errors || {});
            setError(err.response?.data?.message || "Unable to save task.");
        } finally {
            setLoading(false);
        }
    };

    const fieldError = (name) =>
        errors[name]?.map((message, i) => (
            <small className="field-error" key={i}>{message}</small>
        ));

    return (
        <div className="modal-overlay">
            <form className="task-modal" onSubmit={handleSubmit}>
                <h2>{task ? "Edit Task" : "Create New Task"}</h2>

                {error && <div className="error-box">{error}</div>}

                <label>Title *</label>
                <input
                    required
                    value={form.title}
                    onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                    }
                />
                {fieldError("title")}

                <label>Description</label>
                <textarea
                    value={form.description}
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                />
                {fieldError("description")}

                <label>Category *</label>
                <select
                    required
                    value={form.category_id}
                    onChange={(e) =>
                        setForm({ ...form, category_id: e.target.value })
                    }
                >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                {fieldError("category_id")}

                <label>Status</label>
                <select
                    value={form.status}
                    onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                    }
                >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
                {fieldError("status")}

                <label>Due Date</label>
                <input
                    type="date"
                    value={form.due_date}
                    onChange={(e) =>
                        setForm({ ...form, due_date: e.target.value })
                    }
                />
                {fieldError("due_date")}

                <div className="modal-actions">
                    <button type="button" className="secondary-button" onClick={onClose}>
                        Cancel
                    </button>

                    <button disabled={loading}>
                        {loading ? "Saving..." : "Save Task"}
                    </button>
                </div>
            </form>
        </div>
    );
}
