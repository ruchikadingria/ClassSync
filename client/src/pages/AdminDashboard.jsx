
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import InstructorForm from "../components/InstructorForm";
import CourseForm from "../components/CourseForm";
import LectureForm from "../components/LectureForm";
import { apiRequest } from "../services/api";

function AdminDashboard({ user, onLogout }) {
    const [instructors, setInstructors] = useState([]);
    const [courses, setCourses] = useState([]);
    const [lectures, setLectures] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        setError("");

        try {
            const [instructorData, courseData, lectureData] = await Promise.all([
                apiRequest("/instructors"),
                apiRequest("/courses"),
                apiRequest("/lectures")
            ]);

            setInstructors(instructorData.instructors || []);
            setCourses(courseData.courses || []);
            setLectures(lectureData.lectures || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCreated = async (successMessage) => {
        setMessage(successMessage);
        await loadData();
    };

    return (
        <div className="app-container">
            <Navbar user={user} onLogout={onLogout} />

            <main className="page-container">
                <div className="welcome-section">
                    <div>
                        <p className="eyebrow">Administrator workspace</p>
                        <h1>Admin Dashboard</h1>
                        <p className="muted">
                            Manage instructors, courses and lecture schedules.
                        </p>
                    </div>

                    <button className="secondary-button" onClick={loadData}>
                        Refresh data
                    </button>
                </div>

                {message && (
                    <div className="notice">
                        {message}
                        <button onClick={() => setMessage("")}>×</button>
                    </div>
                )}

                {error && <p className="error-message">{error}</p>}

                <section className="stats-grid">
                    <StatCard title="Total instructors" value={instructors.length} />
                    <StatCard title="Total courses" value={courses.length} />
                    <StatCard title="Scheduled lectures" value={lectures.length} />
                </section>

                <section className="dashboard-grid">
                    <InstructorForm onCreated={handleCreated} />
                    <CourseForm onCreated={handleCreated} />

                    <LectureForm
                        courses={courses}
                        instructors={instructors}
                        lectures={lectures}
                        onCreated={handleCreated}
                    />
                </section>

                <section className="card table-card">
                    <h2>Instructors</h2>

                    {loading ? (
                        <p>Loading instructors...</p>
                    ) : (
                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {instructors.map((instructor) => (
                                        <tr key={instructor._id}>
                                            <td>{instructor.name}</td>
                                            <td>{instructor.email}</td>
                                            <td>
                                                <span className="status-pill">
                                                    Instructor
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {instructors.length === 0 && (
                                        <tr>
                                            <td colSpan="3">
                                                No instructors added yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                <section className="card table-card">
                    <h2>Courses</h2>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Course</th>
                                    <th>Level</th>
                                    <th>Description</th>
                                </tr>
                            </thead>

                            <tbody>
                                {courses.map((course) => (
                                    <tr key={course._id}>
                                        <td>
                                            {course.image ? (
                                                <img
                                                    src={course.image}
                                                    alt={course.name}
                                                    className="admin-course-image"
                                                />
                                            ) : (
                                                "No image"
                                            )}
                                        </td>
                                        <td>{course.name}</td>
                                        <td>{course.level}</td>
                                        <td>{course.description}</td>
                                    </tr>
                                ))}

                                {courses.length === 0 && (
                                    <tr>
                                        <td colSpan="4">
                                            No courses added yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="card table-card">
                    <h2>Lecture Schedule</h2>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Course</th>
                                    <th>Batch</th>
                                    <th>Instructor</th>
                                </tr>
                            </thead>

                            <tbody>
                                {lectures.map((lecture) => (
                                    <tr key={lecture._id}>
                                        <td>
                                            {new Date(lecture.date).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "long",
                                                    year: "numeric",
                                                    timeZone: "UTC"
                                                }
                                            )}
                                        </td>
                                        <td>{lecture.courseId?.name || "Course"}</td>
                                        <td>{lecture.batchName}</td>
                                        <td>
                                            {lecture.instructorId?.name || "Instructor"}
                                        </td>
                                    </tr>
                                ))}

                                {lectures.length === 0 && (
                                    <tr>
                                        <td colSpan="4">
                                            No lectures scheduled yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
