
import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, ListTodo, Clock, CheckCircle2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import ConfirmDialog from "../components/ConfirmDialog";
import { getCategories, getTasks, updateTask, deleteTask } from "../api/taskApi";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [status, setStatus] = useState("all");
    const [categoryId, setCategoryId] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [modalTask, setModalTask] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const loadData = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [categoryData, taskData] = await Promise.all([
                getCategories(),
                getTasks(),
            ]);

            setCategories(categoryData);
            setTasks(taskData);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load tasks."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesStatus =
                status === "all" || task.status === status;

            const matchesCategory =
                categoryId === "all" ||
                String(task.category_id) === categoryId;

            return matchesStatus && matchesCategory;
        });
    }, [tasks, status, categoryId]);

    const stats = {
        total: tasks.length,
        pending: tasks.filter(t => t.status === "pending").length,
        inProgress: tasks.filter(t => t.status === "in_progress").length,
        completed: tasks.filter(t => t.status === "completed").length,
    };

    const handleStatusChange = async (id, newStatus) => {
        const previousTasks = tasks;

        setTasks(current =>
            current.map(task =>
                task.id === id ? { ...task, status: newStatus } : task
            )
        );

        try {
            const updated = await updateTask(id, { status: newStatus });

            setTasks(current =>
                current.map(task => task.id === id ? updated : task)
            );
        } catch (err) {
            setTasks(previousTasks);
            alert(err.response?.data?.message || "Unable to update status.");
        }
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        setDeleteLoading(true);

        try {
            await deleteTask(deleteTarget.id);
            setTasks(current =>
                current.filter(task => task.id !== deleteTarget.id)
            );
            setDeleteTarget(null);
        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete task.");
        } finally {
            setDeleteLoading(false);
        }
    };

    const openCreate = () => {
        setModalTask(null);
        setModalOpen(true);
    };

    const openEdit = (task) => {
        setModalTask(task);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalTask(null);
    };

    const handleSaved = async () => {
        closeModal();
        await loadData();
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <Header />

                <section className="stats-grid">
                    <div className="stat-card">
                        <ListTodo />
                        <span>Total Tasks</span>
                        <h2>{stats.total}</h2>
                    </div>

                    <div className="stat-card">
                        <Clock />
                        <span>Pending</span>
                        <h2>{stats.pending}</h2>
                    </div>

                    <div className="stat-card">
                        <Clock />
                        <span>In Progress</span>
                        <h2>{stats.inProgress}</h2>
                    </div>

                    <div className="stat-card">
                        <CheckCircle2 />
                        <span>Completed</span>
                        <h2>{stats.completed}</h2>
                    </div>
                </section>

                <section id="tasks" className="tasks-section">
                    <div className="section-heading">
                        <div>
                            <h2>My Tasks</h2>
                            <p>Manage and track your daily activities.</p>
                        </div>

                        <button onClick={openCreate}>
                            <Plus size={18} />
                            New Task
                        </button>
                    </div>

                    <div className="filters">
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>

                        <select
                            value={categoryId}
                            onChange={e => setCategoryId(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            {categories.map(category => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {error && <div className="error-box">{error}</div>}

                    {loading ? (
                        <div className="empty-state">Loading tasks...</div>
                    ) : filteredTasks.length === 0 ? (
                        <div className="empty-state">
                            <ListTodo size={40} />
                            <h3>No tasks found</h3>
                            <p>Try changing your filters or create a task.</p>
                        </div>
                    ) : (
                        <div className="task-grid">
                            {filteredTasks.map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onEdit={openEdit}
                                    onDelete={setDeleteTarget}
                                    onStatusChange={handleStatusChange}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </main>

            {modalOpen && (
                <TaskModal
                    task={modalTask}
                    categories={categories}
                    onClose={closeModal}
                    onSaved={handleSaved}
                />
            )}

            {deleteTarget && (
                <ConfirmDialog
                    title="Delete Task"
                    message={`Are you sure you want to delete "${deleteTarget.title}"?`}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteTarget(null)}
                    loading={deleteLoading}
                />
            )}
        </div>
    );
}
