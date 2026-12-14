
import { useAuth } from "../context/AuthContext";

export default function Header() {
    const { user } = useAuth();

    return (
        <header className="header">
            <div>
                <h2>Dashboard</h2>
                <p>Manage your work and stay organized.</p>
            </div>

            <div className="user-info">
                <div className="avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span>{user?.name}</span>
            </div>
        </header>
    );
}
