import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "hello@lifebynumbers.com",
    to:   process.env.CONTACT_TO_EMAIL  ?? "owner@lifebynumbers.com",
    subject: `[Life By Numbers] ${data.subject}`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;color:#2A2820;">
        <h2 style="font-family:Georgia,serif;color:#2A2820;">New contact message</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;font-weight:600;width:100px;">Name</td><td>${data.name}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600;">Email</td><td><a href="mailto:${data.email}">${data.email}</a></td></tr>
          <tr><td style="padding:8px 0;font-weight:600;">Subject</td><td>${data.subject}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #EDE8E0;margin:16px 0;"/>
        <p style="white-space:pre-wrap;line-height:1.7;">${data.message}</p>
      </div>
    `,
  });
}
