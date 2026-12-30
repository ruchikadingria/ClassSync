import express from "express";

import {
    getInstructors,
    addInstructor
} from "../controllers/instructorController.js";

import {
    protect,
    authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    getInstructors
);

router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    addInstructor
);

export default router;