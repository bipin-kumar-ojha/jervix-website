import mongoose from "mongoose";

export const PARTNERSHIP_TYPES = [
  "White-Label Delivery Partner",
  "Referral Partner",
  "Strategic Tech Partner",
];

export const PARTNER_STATUSES = ["pending_review", "approved", "active"];

const partnerSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    websiteUrl: {
      type: String,
      required: true,
      trim: true,
    },
    contactName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    businessEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    whatsapp: {
      type: String,
      required: true,
      trim: true,
    },
    partnershipType: {
      type: String,
      enum: PARTNERSHIP_TYPES,
      required: true,
    },
    serviceInterests: {
      type: [String],
      required: true,
      default: [],
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    ndaAccepted: {
      type: Boolean,
      required: true,
      default: false,
    },
    status: {
      type: String,
      enum: PARTNER_STATUSES,
      default: "pending_review",
      index: true,
    },
    internalNotes: {
      type: String,
      trim: true,
      default: "",
    },
    commissionTerms: {
      type: String,
      trim: true,
      default: "",
    },
    source: {
      type: String,
      enum: ["public_partners_page", "admin_onboarding"],
      default: "public_partners_page",
    },
  },
  {
    timestamps: true,
  }
);

partnerSchema.index({ createdAt: -1 });
partnerSchema.index({ status: 1, partnershipType: 1, createdAt: -1 });

const Partner = mongoose.models.Partner || mongoose.model("Partner", partnerSchema);

export default Partner;
