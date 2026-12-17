import mongoose from "mongoose";
import Partner, { PARTNER_STATUSES } from "../models/partner.model.js";

const trimString = (value) => (typeof value === "string" ? value.trim() : "");

/**
 * POST /api/v1/partners
 * Public self-registration — forces status to pending_review.
 */
export async function registerPublicPartner(req, res) {
  try {
    const companyName = trimString(req.body?.companyName);
    const websiteUrl = trimString(req.body?.websiteUrl);
    const contactName = trimString(req.body?.contactName);
    const role = trimString(req.body?.role);
    const businessEmail = trimString(req.body?.businessEmail).toLowerCase();
    const whatsapp = trimString(req.body?.whatsapp);
    const partnershipType = trimString(req.body?.partnershipType);
    const serviceInterests = Array.isArray(req.body?.serviceInterests)
      ? req.body.serviceInterests.map(trimString).filter(Boolean)
      : [];
    const notes = trimString(req.body?.notes);
    const ndaAccepted = Boolean(req.body?.ndaAccepted);

    if (
      !companyName ||
      !websiteUrl ||
      !contactName ||
      !role ||
      !businessEmail ||
      !whatsapp ||
      !partnershipType ||
      serviceInterests.length === 0 ||
      !ndaAccepted
    ) {
      return res.status(400).json({
        success: false,
        message: "All required partner onboarding fields and NDA consent must be completed.",
      });
    }

    const partner = await Partner.create({
      companyName,
      websiteUrl,
      contactName,
      role,
      businessEmail,
      whatsapp,
      partnershipType,
      serviceInterests,
      notes,
      ndaAccepted: true,
      status: "pending_review",
      source: "public_partners_page",
    });

    return res.status(201).json({
      success: true,
      message: "Partnership application saved with pending_review status.",
      data: partner,
    });
  } catch (error) {
    console.error("Failed to create partner application:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while saving partner application.",
    });
  }
}

/**
 * POST /api/v1/partners/admin
 * Protected admin route to manually onboard a confirmed partner with status & commercial terms.
 */
export async function createAdminPartner(req, res) {
  try {
    const status = trimString(req.body?.status) || "pending_review";
    if (!PARTNER_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid partner status." });
    }

    const partner = await Partner.create({
      companyName: trimString(req.body?.companyName),
      websiteUrl: trimString(req.body?.websiteUrl),
      contactName: trimString(req.body?.contactName),
      role: trimString(req.body?.role),
      businessEmail: trimString(req.body?.businessEmail).toLowerCase(),
      whatsapp: trimString(req.body?.whatsapp),
      partnershipType: trimString(req.body?.partnershipType),
      serviceInterests: Array.isArray(req.body?.serviceInterests)
        ? req.body.serviceInterests.map(trimString).filter(Boolean)
        : [],
      notes: trimString(req.body?.notes),
      ndaAccepted: Boolean(req.body?.ndaAccepted),
      status,
      internalNotes: trimString(req.body?.internalNotes),
      commissionTerms: trimString(req.body?.commissionTerms),
      source: "admin_onboarding",
    });

    return res.status(201).json({
      success: true,
      message: "Partner onboarded successfully.",
      data: partner,
    });
  } catch (error) {
    console.error("Failed to onboard partner:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while onboarding partner.",
    });
  }
}

export async function getPartners(req, res) {
  try {
    const partners = await Partner.find({}).sort({ createdAt: -1 }).lean();
    return res.status(200).json({
      success: true,
      total: partners.length,
      data: partners,
    });
  } catch (error) {
    console.error("Failed to fetch partners:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching partners.",
    });
  }
}

export async function updatePartner(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid partner ID." });
    }

    const updates = {};
    const allowedFields = [
      "companyName",
      "websiteUrl",
      "contactName",
      "role",
      "businessEmail",
      "whatsapp",
      "partnershipType",
      "notes",
      "status",
      "internalNotes",
      "commissionTerms",
    ];

    allowedFields.forEach((field) => {
      if (req.body?.[field] !== undefined) {
        updates[field] = trimString(req.body[field]);
      }
    });

    if (Array.isArray(req.body?.serviceInterests)) {
      updates.serviceInterests = req.body.serviceInterests.map(trimString).filter(Boolean);
    }

    if (req.body?.ndaAccepted !== undefined) {
      updates.ndaAccepted = Boolean(req.body.ndaAccepted);
    }

    const partner = await Partner.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!partner) {
      return res.status(404).json({ success: false, message: "Partner not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Partner updated successfully.",
      data: partner,
    });
  } catch (error) {
    console.error("Failed to update partner:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while updating partner.",
    });
  }
}
