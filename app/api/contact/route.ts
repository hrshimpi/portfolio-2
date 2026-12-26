import { NextRequest, NextResponse } from "next/server";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    // Hidden field that only bots fill in
    if (body?.company) return NextResponse.json({ message: "Email sent successfully" });

    if (!name || !email || !message) return fail("All fields are required", 400);
    if (name.length > 100 || email.length > 200 || message.length > 5000) return fail("Message is too long", 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Invalid email address", 400);

    const key = process.env.RESEND_API_KEY;
    if (!key) {
      console.error("RESEND_API_KEY is not set");
      return fail("Email service is not configured", 500);
    }

    // Plain text only, so visitor input is never interpreted as HTML
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_EMAIL || "himanshu.shimpi.02@gmail.com",
        replyTo: email,
        subject: `Portfolio contact: ${name.replace(/[\r\n]+/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error("Resend API error:", await response.text());
      return fail("Failed to send email", 500);
    }
    return NextResponse.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Contact form error:", error);
    return fail("Internal server error", 500);
  }
}
