import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

function App() {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("classsync_user");
        return saved ? JSON.parse(saved) : null;
    });

    const [token, setToken] = useState(() => localStorage.getItem("classsync_token") || "");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [instructors, setInstructors] = useState([]);
    const [courses, setCourses] = useState([]);
    const [lectures, setLectures] = useState([]);

    const [instructorForm, setInstructorForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [courseForm, setCourseForm] = useState({
        name: "",
        level: "Beginner",
        description: "",
        image: ""
    });

    const [lectureForm, setLectureForm] = useState({
        courseId: "",
        batchName: "",
        instructorId: "",
        date: ""
    });

    const request = async (path, options = {}) => {
        const response = await fetch(`${API}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
        }

        return data;
    };

    const loadAdminData = async () => {
        try {
            const [instructorData, courseData, lectureData] = await Promise.all([
                request("/instructors"),
                request("/courses"),
                request("/lectures")
            ]);

            setInstructors(instructorData.instructors);
            setCourses(courseData.courses);
            setLectures(lectureData.lectures);
        } catch (error) {
            setMessage(error.message);
        }
    };

    const loadInstructorLectures = async () => {
        try {
            const data = await request("/lectures/my");
            setLectures(data.lectures);
        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        if (user && token) {
            if (user.role === "admin") {
                loadAdminData();
            } else {
                loadInstructorLectures();
            }
        }
    }, [user, token]);

    const handleLogin = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(`${API}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            localStorage.setItem("classsync_token", data.token);
            localStorage.setItem("classsync_user", JSON.stringify(data.user));

            setToken(data.token);
            setUser(data.user);
            setPassword("");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("classsync_token");
        localStorage.removeItem("classsync_user");
        setToken("");
        setUser(null);
        setLectures([]);
        setMessage("");
    };

    const handleAddInstructor = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            await request("/instructors", {
                method: "POST",
                body: JSON.stringify(instructorForm)
            });

            setInstructorForm({ name: "", email: "", password: "" });
            setMessage("Instructor added successfully.");
            await loadAdminData();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleAddCourse = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            await request("/courses", {
                method: "POST",
                body: JSON.stringify(courseForm)
            });

            setCourseForm({
                name: "",
                level: "Beginner",
                description: "",
                image: ""
            });

            setMessage("Course added successfully.");
            await loadAdminData();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleAddLecture = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            await request("/lectures", {
                method: "POST",
                body: JSON.stringify(lectureForm)
            });

            setLectureForm({
                courseId: "",
                batchName: "",
                instructorId: "",
                date: ""
            });

            setMessage("Lecture scheduled successfully.");
            await loadAdminData();
        } catch (error) {
            setMessage(error.message);
        }
    };

    if (!user) {
        return (
            <main className="login-page">
                <section className="login-card">
                    <div className="brand-mark">CS</div>
                    <h1>Welcome to ClassSync</h1>
                    <p className="muted">Smart Lecture Scheduling & Management Platform</p>

                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>Email address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        {message && <p className="error-message">{message}</p>}

                        <button className="primary-button full-width" disabled={loading}>
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    <p className="login-footer">Secure access for administrators and instructors</p>
                </section>
            </main>
        );
    }

    return (
        <div className="app-container">
            <header className="topbar">
                <div className="brand">
                    <div className="brand-mark small">CS</div>
                    <div>
                        <h2>ClassSync</h2>
                        <span>Lecture Management</span>
                    </div>
                </div>

                <div className="profile-area">
                    <div>
                        <strong>{user.name}</strong>
                        <span>{user.role}</span>
                    </div>
                    <button className="secondary-button" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className="page-container">
                <div className="welcome-section">
                    <div>
                        <p className="eyebrow">{user.role} workspace</p>
                        <h1>{user.role === "admin" ? "Admin Dashboard" : "My Lectures"}</h1>
                        <p className="muted">
                            {user.role === "admin"
                                ? "Manage instructors, courses and lecture schedules."
                                : "View your assigned lectures and upcoming sessions."}
                        </p>
                    </div>

                    {user.role === "admin" && (
                        <button className="secondary-button" onClick={loadAdminData}>
                            Refresh data
                        </button>
                    )}
                </div>

                {message && (
                    <div className="notice" role="status">
                        {message}
                        <button onClick={() => setMessage("")}>×</button>
                    </div>
                )}

                {user.role === "admin" ? (
                    <>
                        <section className="stats-grid">
                            <div className="stat-card">
                                <span>Total instructors</span>
                                <strong>{instructors.length}</strong>
                            </div>
                            <div className="stat-card">
                                <span>Total courses</span>
                                <strong>{courses.length}</strong>
                            </div>
                            <div className="stat-card">
                                <span>Scheduled lectures</span>
                                <strong>{lectures.length}</strong>
                            </div>
                        </section>

                        <section className="dashboard-grid">
                            <div className="card">
                                <h2>Add Instructor</h2>
                                <p className="section-description">Create an instructor account.</p>

                                <form onSubmit={handleAddInstructor}>
                                    <div className="form-group">
                                        <label>Full name</label>
                                        <input
                                            value={instructorForm.name}
                                            onChange={(e) => setInstructorForm({ ...instructorForm, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            value={instructorForm.email}
                                            onChange={(e) => setInstructorForm({ ...instructorForm, email: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Temporary password</label>
                                        <input
                                            type="password"
                                            minLength="6"
                                            value={instructorForm.password}
                                            onChange={(e) => setInstructorForm({ ...instructorForm, password: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <button className="primary-button">Add instructor</button>
                                </form>
                            </div>

                            <div className="card">
                                <h2>Add Course</h2>
                                <p className="section-description">Create a course before scheduling its batches.</p>

                                <form onSubmit={handleAddCourse}>
                                    <div className="form-group">
                                        <label>Course name</label>
                                        <input
                                            value={courseForm.name}
                                            onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Level</label>
                                        <select
                                            value={courseForm.level}
                                            onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}
                                        >
                                            <option>Beginner</option>
                                            <option>Intermediate</option>
                                            <option>Advanced</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Description</label>
                                        <textarea
                                            rows="3"
                                            value={courseForm.description}
                                            onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Course image URL</label>
                                        <input
                                            type="url"
                                            placeholder="https://example.com/course.jpg"
                                            value={courseForm.image}
                                            onChange={(e) => setCourseForm({ ...courseForm, image: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <button className="primary-button">Add course</button>
                                </form>
                            </div>

                            <div className="card full-span">
                                <h2>Schedule a Lecture Batch</h2>
                                <p className="section-description">
                                    Assign an instructor to a course batch on a particular date.
                                </p>

                                <form className="schedule-form" onSubmit={handleAddLecture}>
                                    <div className="form-group">
                                        <label>Course</label>
                                        <select
                                            value={lectureForm.courseId}
                                            onChange={(e) => setLectureForm({ ...lectureForm, courseId: e.target.value })}
                                            required
                                        >
                                            <option value="">Select course</option>
                                            {courses.map((course) => (
                                                <option key={course._id} value={course._id}>
                                                    {course.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Batch name</label>
                                        <input
                                            value={lectureForm.batchName}
                                            onChange={(e) => setLectureForm({ ...lectureForm, batchName: e.target.value })}
                                            placeholder="e.g. Morning Batch"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Instructor</label>
                                        <select
                                            value={lectureForm.instructorId}
                                            onChange={(e) => setLectureForm({ ...lectureForm, instructorId: e.target.value })}
                                            required
                                        >
                                            <option value="">Select instructor</option>
                                            {instructors.map((instructor) => (
                                                <option key={instructor._id} value={instructor._id}>
                                                    {instructor.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Lecture date</label>
                                        <input
                                            type="date"
                                            min={new Date().toISOString().split("T")[0]}
                                            value={lectureForm.date}
                                            onChange={(e) => setLectureForm({ ...lectureForm, date: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <button className="primary-button schedule-button">
                                        Schedule lecture
                                    </button>
                                </form>
                                <p className="helper-text">
                                    An instructor cannot be assigned to two lectures on the same date.
                                </p>
                            </div>
                        </section>

                        <section className="card table-card">
                            <h2>Instructors</h2>
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr><th>Name</th><th>Email</th><th>Role</th></tr>
                                    </thead>
                                    <tbody>
                                        {instructors.map((instructor) => (
                                            <tr key={instructor._id}>
                                                <td>{instructor.name}</td>
                                                <td>{instructor.email}</td>
                                                <td><span className="status-pill">Instructor</span></td>
                                            </tr>
                                        ))}
                                        {instructors.length === 0 && (
                                            <tr><td colSpan="3">No instructors added yet.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="card table-card">
                            <h2>Courses</h2>
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr><th>Course</th><th>Level</th><th>Description</th></tr>
                                    </thead>
                                    <tbody>
                                        {courses.map((course) => (
                                            <tr key={course._id}>
                                                <td>{course.name}</td>
                                                <td>{course.level}</td>
                                                <td>{course.description}</td>
                                            </tr>
                                        ))}
                                        {courses.length === 0 && (
                                            <tr><td colSpan="3">No courses added yet.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </>
                ) : (
                    <section className="card table-card">
                        <h2>Assigned Lectures</h2>
                        <p className="section-description">Your upcoming and scheduled sessions.</p>

                        <div className="lecture-list">
                            {lectures.map((lecture) => (
                                <article className="lecture-card" key={lecture._id}>
                                    <div className="lecture-date">
                                        {new Date(lecture.date).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "short"
                                        })}
                                    </div>
                                    <div className="lecture-info">
                                        <h3>{lecture.courseId?.name || "Course"}</h3>
                                        <p>{lecture.batchName}</p>
                                        <span>{lecture.courseId?.level || ""}</span>
                                    </div>
                                </article>
                            ))}

                            {lectures.length === 0 && (
                                <p className="empty-state">You do not have any lectures assigned yet.</p>
                            )}
                        </div>
                    </section>
                )}

                {user.role === "admin" && (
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
                                            <td>{new Date(lecture.date).toLocaleDateString("en-IN")}</td>
                                            <td>{lecture.courseId?.name || "Course"}</td>
                                            <td>{lecture.batchName}</td>
                                            <td>{lecture.instructorId?.name || "Instructor"}</td>
                                        </tr>
                                    ))}
                                    {lectures.length === 0 && (
                                        <tr><td colSpan="4">No lectures scheduled yet.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

export default App;
