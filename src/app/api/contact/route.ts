import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const data = await request.json();
      console.log("[Contact Form]", data);
    } else {
      const formData = await request.formData();
      const data = Object.fromEntries(formData.entries());
      console.log("[Application Form]", data);
    }

    return NextResponse.json({ success: true, message: "Đã nhận yêu cầu thành công" });
  } catch {
    return NextResponse.json({ success: false, message: "Lỗi xử lý" }, { status: 500 });
  }
}
