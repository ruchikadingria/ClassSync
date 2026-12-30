
import Course from "../models/Course.js";

export const addCourse = async (req, res) => {
    try {
        const { name, level, description, image } = req.body;

        if (!name || !level || !description || !image) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const course = await Course.create({
            name: name.trim(),
            level,
            description: description.trim(),
            image
        });

        res.status(201).json({
            success: true,
            message: "Course added successfully",
            course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to add course",
            error: error.message
        });
    }
};

export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch courses",
            error: error.message
        });
    }
};

export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch course",
            error: error.message
        });
    }
};
