import DemoRequest from "../models/demoRequest.model.js";

/**
 * POST /api/v1/demo-requests
 * Public route to capture Free Homepage Preview requests for preview.jervix.com
 */
export async function createDemoRequest(req, res) {
  try {
    const founderName = String(req.body?.founderName || "").trim();
    const companyName = String(req.body?.companyName || "").trim();
    const businessInfo = String(req.body?.businessInfo || "").trim();
    const whatsapp = String(req.body?.whatsapp || "").trim();
    const source = String(req.body?.source || "home_page").trim();
    const utmSource = String(req.body?.utmSource || "").trim();
    const utmMedium = String(req.body?.utmMedium || "").trim();
    const utmCampaign = String(req.body?.utmCampaign || "").trim();

    if (!founderName || !companyName || !businessInfo || !whatsapp) {
      return res.status(400).json({
        success: false,
        message: "founderName, companyName, businessInfo, and whatsapp are required.",
      });
    }

    const demoRequest = await DemoRequest.create({
      founderName,
      companyName,
      businessInfo,
      whatsapp,
      source: source || (utmSource === "visiting_card" ? "visiting_card" : "home_page"),
      utmSource,
      utmMedium,
      utmCampaign,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Demo preview request saved successfully.",
      data: demoRequest,
    });
  } catch (error) {
    console.error("Failed to create demo request:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while saving demo request.",
    });
  }
}
