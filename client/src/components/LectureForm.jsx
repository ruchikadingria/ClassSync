import { useState } from "react";
import { apiRequest } from "../services/api";

function LectureForm({ courses, instructors, lectures, onCreated }) {
    const [form, setForm] = useState({
        courseId: "",
        batchName: "",
        instructorId: "",
        date: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const busyInstructorIds = lectures
        .filter((lecture) => {
            return new Date(lecture.date).toISOString().slice(0, 10) === form.date;
        })
        .map((lecture) => lecture.instructorId?._id || lecture.instructorId);

    const availableInstructors = instructors.filter(
        (instructor) => !busyInstructorIds.includes(instructor._id)
    );

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await apiRequest("/lectures", {
                method: "POST",
                body: JSON.stringify(form)
            });

            setForm({
                courseId: "",
                batchName: "",
                instructorId: "",
                date: ""
            });

            onCreated("Lecture scheduled successfully.");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card full-span">
            <h2>Schedule a Lecture Batch</h2>
            <p className="section-description">
                Assign an instructor to a course batch on a particular date.
            </p>

            <form className="schedule-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Course</label>
                    <select
                        value={form.courseId}
                        onChange={(e) => setForm({ ...form, courseId: e.target.value })}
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
                        value={form.batchName}
                        onChange={(e) => setForm({ ...form, batchName: e.target.value })}
                        placeholder="e.g. Morning Batch"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Lecture date</label>
                    <input
                        type="date"
                        value={form.date}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setForm({
                            ...form,
                            date: e.target.value,
                            instructorId: ""
                        })}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Instructor</label>
                    <select
                        value={form.instructorId}
                        onChange={(e) => setForm({ ...form, instructorId: e.target.value })}
                        required
                        disabled={!form.date}
                    >
                        <option value="">
                            {form.date ? "Select available instructor" : "Select date first"}
                        </option>

                        {availableInstructors.map((instructor) => (
                            <option key={instructor._id} value={instructor._id}>
                                {instructor.name}
                            </option>
                        ))}
                    </select>

                    {form.date && availableInstructors.length === 0 && (
                        <p className="error-message">
                            No instructors are available on this date.
                        </p>
                    )}
                </div>

                <button
                    className="primary-button schedule-button"
                    disabled={loading || availableInstructors.length === 0}
                >
                    {loading ? "Scheduling..." : "Schedule lecture"}
                </button>
            </form>

            {error && <p className="error-message">{error}</p>}

            <p className="helper-text">
                An instructor cannot be assigned to two lectures on the same date.
            </p>
        </div>
    );
}

export default LectureForm;
