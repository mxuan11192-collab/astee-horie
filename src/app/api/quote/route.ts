import { sendQuoteNotifications } from "@/lib/quote/notifications";
import type { QuoteFormPayload } from "@/lib/quote/types";
import { PROJECT_TYPES } from "@/lib/quote/types";
import { validateQuoteFiles } from "@/lib/quote/validate-files";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (!name || !phone || !email) {
      return NextResponse.json({ success: false, message: "missing_required" }, { status: 400 });
    }

    const projectType = String(formData.get("projectType") ?? "").trim();
    if (projectType && !PROJECT_TYPES.includes(projectType as (typeof PROJECT_TYPES)[number])) {
      return NextResponse.json({ success: false, message: "invalid_project_type" }, { status: 400 });
    }

    const files = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    const fileError = validateQuoteFiles(files);
    if (fileError) {
      return NextResponse.json({ success: false, message: fileError }, { status: 400 });
    }

    const payload: QuoteFormPayload = {
      name,
      company: String(formData.get("company") ?? "").trim() || undefined,
      country: String(formData.get("country") ?? "").trim() || undefined,
      phone,
      email,
      projectType: projectType || undefined,
      area: String(formData.get("area") ?? "").trim() || undefined,
      quantity: String(formData.get("quantity") ?? "").trim() || undefined,
      colors: String(formData.get("colors") ?? "").trim() || undefined,
      budget: String(formData.get("budget") ?? "").trim() || undefined,
      timeline: String(formData.get("timeline") ?? "").trim() || undefined,
      requirements: String(formData.get("requirements") ?? "").trim() || undefined,
      locale: String(formData.get("locale") ?? "").trim() || undefined,
      source: String(formData.get("source") ?? "website").trim() || undefined,
    };

    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      }))
    );

    await sendQuoteNotifications(payload, attachments);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Quote API]", err);
    return NextResponse.json({ success: false, message: "server_error" }, { status: 500 });
  }
}
