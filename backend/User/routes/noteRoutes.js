import express from "express";
import { createNote,getNotes,updateNote,deleteNote  } from "../controller/createNote.js";
import verifyToken from "../../Middleware/verifyToken.js"
const router = express.Router();

router.post("/createNote",verifyToken(),createNote)
router.get("/getNote",verifyToken(),getNotes)
router.put("/updateNote/:id",verifyToken(),updateNote)
router.delete("/deleteNote/:id",verifyToken(),deleteNote )


    export default router;