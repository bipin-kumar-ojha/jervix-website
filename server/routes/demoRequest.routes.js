import express from "express";
import { createDemoRequest } from "../controllers/demoRequest.controller.js";

const router = express.Router();

router.post("/", createDemoRequest);

export default router;
