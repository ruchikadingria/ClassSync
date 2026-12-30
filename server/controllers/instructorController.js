import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const getInstructors = async (req, res) => {
    try {
        const instructors = await User.find({
            role: "instructor"
        }).select("-password");

        res.status(200).json({
            success: true,
            count: instructors.length,
            instructors
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch instructors",
            error: error.message
        });
    }
};

export const addInstructor = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const instructor = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: "instructor"
        });

        res.status(201).json({
            success: true,
            message: "Instructor added successfully",
            instructor: {
                id: instructor._id,
                name: instructor.name,
                email: instructor.email,
                role: instructor.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to add instructor",
            error: error.message
        });
    }
};