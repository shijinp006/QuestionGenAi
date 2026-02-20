import express from "express";
import { register, getAllStudents, deleteUser, updateUserStatus } from "../controller/register.controller.js";
import verifyToken from "../../Middleware/verifyToken.js"
const router = express.Router();

// Register route
router.post("/register", register);
router.get("/getStudents", verifyToken(), getAllStudents);
router.delete("/deleteUser/:id", verifyToken(), deleteUser);
router.put("/updateUserStatus/:id", verifyToken(), updateUserStatus);

export default router;
