
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { signUp, loading, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setError("");

        try {
            await signUp(form);
            navigate("/", { replace: true });
        } catch (err) {
            setErrors(err.response?.data?.errors || {});
            setError(err.response?.data?.message || "Registration failed.");
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Create account</h1>
                <p>Start organizing your tasks.</p>

                {error && <div className="error-box">{error}</div>}

                {[
                    ["name", "Full name", "text"],
                    ["email", "Email", "email"],
                    ["password", "Password", "password"],
                    ["password_confirmation", "Confirm password", "password"],
                ].map(([name, label, type]) => (
                    <div key={name}>
                        <label>{label}</label>
                        <input
                            type={type}
                            required
                            value={form[name]}
                            onChange={(e) =>
                                setForm({ ...form, [name]: e.target.value })
                            }
                        />
                        {errors[name]?.map((message, i) => (
                            <small className="field-error" key={i}>
                                {message}
                            </small>
                        ))}
                    </div>
                ))}

                <button disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                </button>

                <p>
                    Already registered? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </div>
    );
}
