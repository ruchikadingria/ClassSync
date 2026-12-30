
import { useState } from "react";
import { apiRequest } from "../services/api";

function CourseForm({ onCreated }) {
    const [form, setForm] = useState({
        name: "",
        level: "Beginner",
        description: ""
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            setError("Please select a course image.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("level", form.level);
            formData.append("description", form.description);
            formData.append("image", image);

            await apiRequest("/courses", {
                method: "POST",
                body: formData
            });

            setForm({
                name: "",
                level: "Beginner",
                description: ""
            });

            setImage(null);

            const fileInput = document.getElementById("course-image");
            if (fileInput) fileInput.value = "";

            onCreated("Course added successfully.");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>Add Course</h2>

            <p className="section-description">
                Create a course and upload its image.
            </p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Course Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter course name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Course Level</label>
                    <select
                        name="level"
                        value={form.level}
                        onChange={handleChange}
                    >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter course description"
                        rows="3"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Course Image</label>
                    <input
                        id="course-image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setImage(e.target.files[0] || null)}
                        required
                    />
                    <span className="helper-text">
                        JPG, PNG or WebP. Maximum size: 5 MB.
                    </span>
                    {image && (
                        <span className="helper-text">
                            Selected: {image.name}
                        </span>
                    )}
                </div>

                {error && <p className="error-message">{error}</p>}

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? "Uploading..." : "Add Course"}
                </button>
            </form>
        </div>
    );
}

export default CourseForm;
