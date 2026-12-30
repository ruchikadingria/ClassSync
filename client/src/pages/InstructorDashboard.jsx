
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

function InstructorDashboard({ user, onLogout }) {
    const [lectures, setLectures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadLectures = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await apiRequest("/lectures/my");
            setLectures(data.lectures || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLectures();
    }, []);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        });

    return (
        <div className="app-container">
            <Navbar user={user} onLogout={onLogout} />

            <main className="page-container">
                <div className="welcome-section">
                    <div>
                        <p className="eyebrow">Instructor workspace</p>
                        <h1>Instructor Dashboard</h1>
                        <p className="muted">
                            Welcome, {user?.name || "Instructor"}.
                            Here are your assigned lectures.
                        </p>
                    </div>

                    <button
                        className="secondary-button"
                        onClick={loadLectures}
                        disabled={loading}
                    >
                        {loading ? "Refreshing..." : "Refresh lectures"}
                    </button>
                </div>

                <section className="stats-grid">
                    <div className="stat-card">
                        <p className="stat-title">Total assigned lectures</p>
                        <h2 className="stat-value">{lectures.length}</h2>
                    </div>
                </section>

                <section className="card instructor-schedule-section">
                    <div className="schedule-heading">
                        <div>
                            <h2>My Lecture Schedule</h2>
                            <p className="section-description">
                                View your assigned courses, batches and lecture dates.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading your lectures...</p>
                    ) : error ? (
                        <p className="error-message">{error}</p>
                    ) : lectures.length === 0 ? (
                        <div className="empty-state">
                            <h3>No lectures assigned yet</h3>
                            <p>
                                Your scheduled lectures will appear here
                                once the administrator assigns them.
                            </p>
                        </div>
                    ) : (
                        <div className="instructor-lecture-grid">
                            {lectures.map((lecture) => (
                                <article
                                    className="instructor-lecture-card"
                                    key={lecture._id}
                                >
                                    <div className="instructor-course-image-wrapper">
                                        {lecture.courseId?.image ? (
                                            <img
                                                className="instructor-course-image"
                                                src={lecture.courseId.image}
                                                alt={lecture.courseId.name}
                                            />
                                        ) : (
                                            <div className="instructor-image-placeholder">
                                                Course Image
                                            </div>
                                        )}
                                    </div>

                                    <div className="instructor-lecture-content">
                                        <div className="instructor-course-top">
                                            <span className="status-pill">
                                                {lecture.courseId?.level || "Course"}
                                            </span>
                                        </div>

                                        <h3>
                                            {lecture.courseId?.name || "Course"}
                                        </h3>

                                        <p className="lecture-description">
                                            {lecture.courseId?.description ||
                                                "No course description available."}
                                        </p>

                                        <div className="instructor-lecture-divider" />

                                        <div className="lecture-detail">
                                            <strong>Date</strong>
                                            <span>{formatDate(lecture.date)}</span>
                                        </div>

                                        <div className="lecture-detail">
                                            <strong>Batch</strong>
                                            <span>{lecture.batchName}</span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default InstructorDashboard;
