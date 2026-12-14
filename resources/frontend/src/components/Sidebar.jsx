
import { CheckSquare, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
    const { signOut } = useAuth();

    return (
        <aside className="sidebar">
            <h2>TaskFlow.</h2>

            <nav>
                <a href="/" className="active">
                    <LayoutDashboard size={18} />
                    Dashboard
                </a>
                <a href="/#tasks">
                    <CheckSquare size={18} />
                    My Tasks
                </a>
            </nav>

            <button className="logout-button" onClick={signOut}>
                <LogOut size={18} />
                Logout
            </button>
        </aside>
    );
}
