
import Course from "../models/Course.js";
import cloudinary from "../config/cloudinary.js";

export const addCourse = async (req, res) => {
    try {
        const { name, level, description } = req.body;

        if (!name || !level || !description || !req.file) {
            return res.status(400).json({
                success: false,
                message: "Please provide all course details and an image."
            });
        }

        const imageUrl = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "classsync/courses",
                    resource_type: "image"
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result.secure_url);
                    }
                }
            );

            uploadStream.end(req.file.buffer);
        });

        const course = await Course.create({
            name,
            level,
            description,
            image: imageUrl
        });

        res.status(201).json({
            success: true,
            message: "Course added successfully.",
            course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to add course.",
            error: error.message
        });
    }
};

export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        res.status(200).json({
            success: true,
            course
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
