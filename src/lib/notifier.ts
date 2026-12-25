import nodemailer from "nodemailer";
import type { BuyerRecord } from "./buyers-store";
import type { LeadRecord } from "./leads-store";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildLeadEmailHtml(lead: LeadRecord, recipientTitle: string, introText: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 580px; padding: 22px; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="color: #012348; margin-top: 0;">${escapeHtml(recipientTitle)}</h2>
      <p style="color: #475569; font-size: 14px;">${introText}</p>
      <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #64748b;">Customer:</td><td style="font-weight: bold;">${escapeHtml(lead.customerName)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Phone:</td><td style="font-weight: bold; color: #1F6BCB;">${escapeHtml(lead.customerPhone)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">ZIP Code:</td><td>${escapeHtml(lead.zipCode)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Service:</td><td>${escapeHtml(lead.serviceRequested)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Urgency:</td><td>${escapeHtml(lead.urgency)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Insurance:</td><td>${escapeHtml(lead.hasInsurance || "unknown")}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Assigned Buyer:</td><td><strong>${escapeHtml(lead.assignedBuyer)}</strong> ($${lead.estimatedValueUsd})</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;">Notes:</td><td>${escapeHtml(lead.notes || "None")}</td></tr>
      </table>
      <p style="margin-top: 16px; font-size: 12px; color: #94a3b8;">Lead ID: ${escapeHtml(lead.id)} • Score: ${lead.leadScore}/100 • Consent IP: ${escapeHtml(lead.consent.ipAddress)}</p>
    </div>
  `;
}

export function isEmailConfigured(): boolean {
  return Boolean(
    (process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()) ||
      process.env.RESEND_API_KEY?.trim()
  );
}

async function sendEmail(to: string, subject: string, html: string): Promise<{ sent: boolean; statusCode?: number }> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  // 1. Hostinger / Custom SMTP (Primary)
  if (smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST?.trim() || "smtp.hostinger.com",
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"DryBoise Leads" <${smtpUser}>`,
        to,
        subject,
        html,
      });
      return { sent: true, statusCode: 250 };
    } catch {
      return { sent: false, statusCode: 500 };
    }
  }

  // 2. Resend API (Optional Fallback)
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "contact@dryboise.com";
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [to],
          subject,
          html,
        }),
      });
      return { sent: res.ok, statusCode: res.status };
    } catch {
      return { sent: false };
    }
  }

  return { sent: false };
}

/**
 * Always notifies the DryBoise operator inbox (contact@dryboise.com) on every new lead.
 */
export async function sendOperatorLeadAlert(
  lead: LeadRecord
): Promise<{ sent: boolean; statusCode?: number }> {
  const notifyTo = process.env.ADMIN_NOTIFY_EMAIL?.trim() || "contact@dryboise.com";
  const subject = `[DryBoise Lead] ${lead.zipCode} — ${lead.serviceRequested} (${lead.customerName})`;
  const html = buildLeadEmailHtml(
    lead,
    "New DryBoise Lead Captured",
    `A new homeowner inquiry was submitted on <strong>${escapeHtml(lead.consent.pageUrl)}</strong>.`
  );
  return sendEmail(notifyTo, subject, html);
}

/**
 * Sends an instant email alert to the matched contractor (skips placeholder .example.com addresses).
 */
export async function sendBuyerEmailAlert(
  lead: LeadRecord,
  buyer: BuyerRecord
): Promise<{ sent: boolean; statusCode?: number }> {
  if (!buyer.email || buyer.email.endsWith(".example.com")) {
    return { sent: false };
  }
  const subject = `New Exclusive Lead (${lead.zipCode}): ${lead.serviceRequested} — ${lead.customerName}`;
  const html = buildLeadEmailHtml(
    lead,
    "New Exclusive Lead Assigned",
    `Hi ${escapeHtml(buyer.contactName)}, a new homeowner inquiry matching your coverage area has been assigned to <strong>${escapeHtml(buyer.companyName)}</strong>.`
  );
  return sendEmail(buyer.email, subject, html);
}
