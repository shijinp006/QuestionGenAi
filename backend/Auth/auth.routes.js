import express from "express";
import { login  } from "./login.controller.js";
import { createDefaultAdmin} from "./createadmin.js"


const router = express.Router();

// Login route
router.post("/login", login);
router.post("/createAdmin", createDefaultAdmin);

export default router;
