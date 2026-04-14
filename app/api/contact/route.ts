import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();
    if (!name || !email || !message) {
      return Response.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: ["cmpriestley23@gmail.com"],
      subject: subject || "New Contact Form Submission",
      replyTo: email,
      html: `
      <h2>New Transmission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p> 
      <p>${message}</p>`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      {
        error: "Transmission failed. Please try again later.",
      },
      { status: 500 },
    );
  }
}
