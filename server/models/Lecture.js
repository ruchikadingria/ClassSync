import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema(
    {
        courseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        batchName: {
            type: String,
            required: true,
            trim: true
        },

        instructorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

lectureSchema.index(
    { instructorId: 1, date: 1 },
    { unique: true }
);

const Lecture = mongoose.model("Lecture", lectureSchema);

export default Lecture;