import express from "express";
const router = express.Router();
import { authAdmin } from "../controllers/adminControllers.js";

router.post("/login", authAdmin);

export default router;
