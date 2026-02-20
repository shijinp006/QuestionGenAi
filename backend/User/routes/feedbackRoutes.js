import express from "express";
import { createFeedback, getAllFeedbacks, deleteFeedback } from "../controller/createFeedback.js"
import verifyToken from "../../Middleware/verifyToken.js"
const router = express.Router();

router.post("/createFeedBack", verifyToken(), createFeedback)
router.get("/getFeedBack", verifyToken(),  getAllFeedbacks)
router.delete("/deleteFeedback/:id", verifyToken(),deleteFeedback)


export default router;