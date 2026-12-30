
import Lecture from "../models/Lecture.js";
import Course from "../models/Course.js";
import User from "../models/User.js";

export const addLecture = async (req, res) => {
    try {
        const { courseId, batchName, instructorId, date } = req.body;

        if (!courseId || !batchName || !instructorId || !date) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const instructor = await User.findOne({
            _id: instructorId,
            role: "instructor"
        });

        if (!instructor) {
            return res.status(404).json({
                success: false,
                message: "Instructor not found"
            });
        }

        const lectureDate = new Date(date);

        if (Number.isNaN(lectureDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid lecture date"
            });
        }

        lectureDate.setUTCHours(0, 0, 0, 0);

        const lecture = await Lecture.create({
            courseId,
            batchName: batchName.trim(),
            instructorId,
            date: lectureDate
        });

        res.status(201).json({
            success: true,
            message: "Lecture scheduled successfully",
            lecture
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This instructor is already assigned to another lecture on this date."
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to schedule lecture",
            error: error.message
        });
    }
};

export const getAllLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find()
            .populate("courseId", "name level image")
            .populate("instructorId", "name email")
            .sort({ date: 1 });

        res.status(200).json({
            success: true,
            count: lectures.length,
            lectures
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch lectures",
            error: error.message
        });
    }
};

export const getMyLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find({
            instructorId: req.user._id
        })
            .populate("courseId", "name level description image")
            .sort({ date: 1 });

        res.status(200).json({
            success: true,
            count: lectures.length,
            lectures
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch your lectures",
            error: error.message
        });
    }
};
