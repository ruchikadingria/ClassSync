
import express from "express";

import {
    addLecture,
    getAllLectures,
    getMyLectures
} from "../controllers/lectureController.js";

import {
    protect,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin schedules a lecture
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    addLecture
);

// Admin views all scheduled lectures
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getAllLectures
);

// Instructor views their assigned lectures
router.get(
    "/my",
    protect,
    authorizeRoles("instructor"),
    getMyLectures
);

export default router;
