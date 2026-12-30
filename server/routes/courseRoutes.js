
import express from "express";

import {
    addCourse,
    getCourses,
    getCourseById
} from "../controllers/courseController.js";

import {
    protect,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    addCourse
);

router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getCourses
);

router.get(
    "/:id",
    protect,
    authorizeRoles("admin"),
    getCourseById
);

export default router;
