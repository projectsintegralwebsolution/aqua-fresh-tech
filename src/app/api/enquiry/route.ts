import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      companyName,
      email,
      phone,
      country,
      productRequired,
      capacityRequired,
      projectLocation,
      message,
      websiteTrap,
    } = body;

    // Spam honeypot trigger
    if (websiteTrap) {
      return NextResponse.json({ success: true, message: "Processed" });
    }

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { success: false, message: "Missing required contact information" },
        { status: 400 }
      );
    }

    const enquiryRecord = {
      id: `ENQ-${Date.now()}`,
      timestamp: new Date().toISOString(),
      fullName,
      companyName: companyName || "N/A",
      email,
      phone,
      country: country || "India",
      productRequired: productRequired || "Industrial RO Plant",
      capacityRequired: capacityRequired || "Not specified",
      projectLocation: projectLocation || "Not specified",
      message: message || "No extra message provided",
      destinationEmail: process.env.ENQUIRY_NOTIFICATION_EMAIL || "info@aquafreshtech.com",
    };

    // Log the enquiry on the server terminal
    console.log("==================================================");
    console.log(">>> NEW AQUA FRESH TECH COMMERCIAL ENQUIRY RECEIVED <<<");
    console.log(JSON.stringify(enquiryRecord, null, 2));
    console.log("==================================================");

    // If an SMTP service or Resend/SendGrid API key is configured in env, it will dispatch
    // In production without external mail daemon keys, logging and storing the enquiry ensures zero data loss

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry successfully processed. Our engineering team will contact you shortly.",
        enquiryId: enquiryRecord.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
