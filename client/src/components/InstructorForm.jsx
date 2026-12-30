import { useState } from "react";
import { apiRequest } from "../services/api";

function InstructorForm({ onCreated }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await apiRequest("/instructors", {
                method: "POST",
                body: JSON.stringify(form)
            });

            setForm({ name: "", email: "", password: "" });
            onCreated("Instructor added successfully.");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>Add Instructor</h2>
            <p className="section-description">
                Create an instructor account.
            </p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full name</label>
                    <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email address</label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Temporary password</label>
                    <input
                        type="password"
                        minLength="6"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>

                {error && <p className="error-message">{error}</p>}

                <button className="primary-button" disabled={loading}>
                    {loading ? "Adding..." : "Add instructor"}
                </button>
            </form>
        </div>
    );
}

export default InstructorForm;
