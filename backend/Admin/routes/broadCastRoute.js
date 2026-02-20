import express from "express";
import { createBroadcast, getUserBroadcasts,removeUserBroadcast } from "../control/CreateBroadCast.js";
import verifyToken from "../../Middleware/verifyToken.js"
const router = express.Router();


router.post("/createBroadCast", verifyToken(), createBroadcast)
router.get("/getBroadcasts",verifyToken(), getUserBroadcasts)
router.put("/removeBroadcast/:id",verifyToken(),removeUserBroadcast)

export default router;