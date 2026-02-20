import express from "express";

import { createQuestionPaper,getStudentPapers ,updateQuestionPaper ,deleteQuestionPaper  } from "../controller/createQuestionPaper.js"
import verifyToken from "../../Middleware/verifyToken.js"
const router = express.Router();

router.post("/createQuestionPaper", verifyToken(), createQuestionPaper)
router.get("/getQuestionPaper", verifyToken(), getStudentPapers )
router.put("/updateQuestionPaper/:id", verifyToken(), updateQuestionPaper)
router.delete("/deleteQuestionPaper/:id", verifyToken(), deleteQuestionPaper )


export default router;