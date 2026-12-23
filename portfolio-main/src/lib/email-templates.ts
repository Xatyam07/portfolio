import { escapeHtml, type ContactPayload } from "~/lib/contact-security";

export interface EmailTemplateResult {
  subject: string;
  html: string;
  text: string;
}

export function formatIstTimestamp(date = new Date()): string {
  return (
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date) + " IST"
  );
}

export function buildOwnerNotificationEmail(
  data: ContactPayload,
  referenceId: string,
  submittedAtIst: string
): EmailTemplateResult {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeCompany = escapeHtml(data.company || "Not specified");
  const safeCategory = escapeHtml(data.category);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  const subject = `[Portfolio Inquiry] — ${data.category} — ${data.name}`;

  const text = [
    `SATYAM MISHRA — ENGINEERING INTELLIGENCE`,
    `New Portfolio Inquiry`,
    ``,
    `Reference ID: ${referenceId}`,
    `Visitor Name: ${data.name}`,
    `Visitor Email: ${data.email}`,
    `Company / Organization: ${data.company || "Not specified"}`,
    `Inquiry Category: ${data.category}`,
    `Subject: ${data.subject}`,
    `Submitted At: ${submittedAtIst}`,
    `Source: satyam.site`,
    ``,
    `Message:`,
    `${data.message}`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#050811;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#050811;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#0b1220;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #1e293b;background-color:#070c17;">
              <p style="margin:0;font-family:monospace;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#00e5ff;">SATYAM MISHRA &mdash; ENGINEERING INTELLIGENCE</p>
              <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#f8fafc;">New Portfolio Inquiry</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13px;">
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;width:160px;font-family:monospace;">Reference ID</td>
                  <td style="padding:8px 0;color:#00e5ff;font-family:monospace;font-weight:600;">${referenceId}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Visitor Name</td>
                  <td style="padding:8px 0;color:#f8fafc;font-weight:600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Visitor Email</td>
                  <td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#00e5ff;text-decoration:none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Company</td>
                  <td style="padding:8px 0;color:#f8fafc;">${safeCompany}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Category</td>
                  <td style="padding:8px 0;color:#10b981;font-weight:600;">${safeCategory}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Subject</td>
                  <td style="padding:8px 0;color:#f8fafc;">${safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Submitted</td>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">${escapeHtml(submittedAtIst)}</td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">Source</td>
                  <td style="padding:8px 0;color:#94a3b8;font-family:monospace;">satyam.site</td>
                </tr>
              </table>

              <div style="margin-top:20px;padding:18px;background-color:#050811;border:1px solid #1e293b;border-radius:12px;">
                <p style="margin:0 0 8px;font-family:monospace;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#00e5ff;">Message</p>
                <p style="margin:0;font-size:14px;line-height:1.65;color:#e2e8f0;">${safeMessage}</p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;border-top:1px solid #1e293b;background-color:#070c17;font-size:12px;color:#94a3b8;">
              Reply directly to this email in Gmail to respond to <strong style="color:#f8fafc;">${safeName}</strong> &middot; <a href="https://satyam.site/" style="color:#00e5ff;text-decoration:none;">satyam.site</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text };
}

export function buildVisitorAckEmail(
  visitorName: string,
  referenceId: string
): EmailTemplateResult {
  const safeName = escapeHtml(visitorName);
  const subject = "Thank you for reaching out — Satyam Mishra";

  const text = [
    `Hi ${visitorName},`,
    ``,
    `Thank you for reaching out through my portfolio. Your inquiry has been received successfully.`,
    `I appreciate your interest and will review your message as soon as possible.`,
    ``,
    `Reference ID: ${referenceId}`,
    ``,
    `Best regards,`,
    `Satyam Mishra`,
    `Software Engineer | Full Stack Developer | AI & Cybersecurity`,
    `https://satyam.site/`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#050811;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#050811;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#0b1220;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #1e293b;background-color:#070c17;">
              <p style="margin:0;font-family:monospace;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#00e5ff;">SATYAM MISHRA &mdash; ENGINEERING INTELLIGENCE</p>
              <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#f8fafc;">Inquiry Received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;font-size:15px;line-height:1.7;color:#cbd5e1;">
              <p style="margin:0 0 16px;color:#f8fafc;">Hi ${safeName},</p>
              <p style="margin:0 0 16px;">Thank you for reaching out through my portfolio. Your inquiry has been received successfully.<br />I appreciate your interest and will review your message as soon as possible.</p>
              <p style="margin:0 0 20px;padding:10px 14px;background-color:#050811;border:1px solid #1e293b;border-radius:10px;font-family:monospace;font-size:12px;color:#94a3b8;">
                Reference ID: <strong style="color:#00e5ff;">${referenceId}</strong>
              </p>
              <p style="margin:0;color:#f8fafc;">Best regards,<br />
                <strong>Satyam Mishra</strong><br />
                <span style="font-size:13px;color:#94a3b8;">Software Engineer | Full Stack Developer | AI &amp; Cybersecurity</span><br />
                <a href="https://satyam.site/" style="font-size:13px;color:#00e5ff;text-decoration:none;">https://satyam.site/</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;border-top:1px solid #1e293b;background-color:#070c17;font-family:monospace;font-size:11px;color:#64748b;">
              Sent from satyam.site &middot; Automated acknowledgment
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text };
}
