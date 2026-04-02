import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  return new Resend(key);
}

function htmlEmail(data: Record<string, string>): string {
  const fields = [
    ["Full Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["State", data.state],
    ["Licensed?", data.licensed],
    ["Years of Experience", data.experience || "Not specified"],
    ["How They Heard About SCF", data.hearAbout || "Not specified"],
    ["Message / Notes", data.message || "None"],
  ];

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Agent Application</title>
</head>
<body style="margin:0;padding:0;background:#0A0A0F;font-family:'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
    <!-- Header -->
    <div style="background:linear-gradient(135deg,#FF6B00,#FFD700);border-radius:16px;padding:32px;text-align:center;margin-bottom:24px;">
      <h1 style="color:#fff;margin:0;font-size:28px;font-weight:900;letter-spacing:0.1em;text-transform:uppercase;">
        NEW AGENT APPLICATION
      </h1>
      <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:14px;">Steel City Financial Recruiting</p>
    </div>

    <!-- Name highlight -->
    <div style="background:#12121A;border:1px solid rgba(255,107,0,0.3);border-radius:12px;padding:20px 24px;margin-bottom:24px;">
      <p style="color:rgba(255,255,255,0.5);font-size:11px;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 4px;">Applicant</p>
      <h2 style="color:#FF6B00;margin:0;font-size:24px;font-weight:700;">${data.fullName || "Unknown"}</h2>
      <p style="color:rgba(255,255,255,0.6);margin:4px 0 0;font-size:14px;">${data.email} · ${data.phone}</p>
    </div>

    <!-- Fields -->
    <div style="background:#12121A;border:1px solid rgba(255,255,255,0.1);border-radius:12px;overflow:hidden;margin-bottom:24px;">
      ${fields
        .map(
          ([label, value], i) => `
        <div style="padding:16px 24px;${i < fields.length - 1 ? "border-bottom:1px solid rgba(255,255,255,0.08);" : ""}">
          <p style="color:rgba(255,255,255,0.4);font-size:11px;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 4px;">${label}</p>
          <p style="color:#fff;margin:0;font-size:15px;">${value || "—"}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <!-- CTA -->
    <div style="text-align:center;padding:24px 0;">
      <a href="mailto:${data.email}" style="display:inline-block;background:#FF6B00;color:#fff;text-decoration:none;font-weight:700;font-size:14px;letter-spacing:0.1em;text-transform:uppercase;padding:14px 32px;border-radius:100px;">
        Reply to ${data.fullName?.split(" ")[0] || "Applicant"} →
      </a>
    </div>

    <!-- Footer -->
    <p style="color:rgba(255,255,255,0.3);font-size:12px;text-align:center;margin:0;">
      Steel City Financial is a licensed insurance agency. © 2026
    </p>
  </div>
</body>
</html>
  `.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { fullName, email, phone, state, licensed, experience, hearAbout, message, formType } = body as Record<
      string,
      string
    >;

    if (!fullName || !email || !phone || !state || !licensed) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const resend = getResend();

    const { error } = await resend.emails.send({
      from: "SCF Recruiting <vault@teamscf.com>",
      to: ["zach@teamscf.com"],
      replyTo: email,
      subject: `New Agent Application from ${fullName}`,
      html: htmlEmail({ fullName, email, phone, state, licensed, experience, hearAbout, message, formType }),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
