import nodemailer from "nodemailer";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function sendNewsletterWelcome(email: string) {
  const { MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_FROM } = process.env;
  if (!MAIL_HOST || !MAIL_USERNAME || !MAIL_PASSWORD) return;

  const transport = nodemailer.createTransport({
    host: MAIL_HOST,
    port: Number(MAIL_PORT ?? 465),
    secure: Number(MAIL_PORT ?? 465) === 465,
    auth: { user: MAIL_USERNAME, pass: MAIL_PASSWORD },
    connectionTimeout: 10000,
  });

  try {
    await transport.sendMail({
      from: MAIL_FROM ?? MAIL_USERNAME,
      to: email,
      subject: "Welcome to SeriesX Events Newsletter!",
      html:
        "<html><body style='font-family:Arial,sans-serif;background:#f5f5f5;padding:20px;'>" +
        "<div style='max-width:600px;margin:0 auto;background:#0A0A0A;border-radius:8px;overflow:hidden;'>" +
        "<div style='background:#D4A853;padding:24px 32px;text-align:center;'>" +
        "<h1 style='margin:0;color:#0A0A0A;letter-spacing:3px;'>SERIESX EVENTS</h1></div>" +
        "<div style='padding:40px 32px;color:#fff;text-align:center;'>" +
        "<h2 style='color:#D4A853;'>Welcome to the Family!</h2>" +
        "<p style='color:rgba(255,255,255,0.7);'>You're now subscribed. Expect exclusive highlights and special offers.</p>" +
        `<p style='color:rgba(255,255,255,0.35);font-size:12px;margin-top:20px;'>Subscribed as: ${escapeHtml(email)}</p>` +
        "</div><div style='background:#111;padding:16px 32px;text-align:center;color:#555;font-size:12px;'>© 2024 SeriesX Events</div>" +
        "</div></body></html>",
    });
  } catch (error) {
    console.error("Newsletter email failed:", error);
  }
}
