import express from "express";
import {
  createAdminPartner,
  getPartners,
  registerPublicPartner,
  updatePartner,
} from "../controllers/partner.controller.js";

const router = express.Router();

router.post("/", registerPublicPartner);
// Protect admin routes with authMiddleware + requireWebsiteAdmin in production backend
router.get("/", getPartners);
router.post("/admin", createAdminPartner);
router.patch("/:id", updatePartner);

export default router;
