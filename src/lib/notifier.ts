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

/**
 * Sends an instant email alert to the matched contractor via Resend API
 * when RESEND_API_KEY is configured in environment variables.
 */
export async function sendBuyerEmailAlert(
  lead: LeadRecord,
  buyer: BuyerRecord
): Promise<{ sent: boolean; statusCode?: number }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "leads@dryboise.com";

  if (!apiKey || !buyer.email) {
    return { sent: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [buyer.email],
        subject: `New Exclusive Lead (${lead.zipCode}): ${lead.serviceRequested} — ${lead.customerName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 560px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #012348; margin-top: 0;">New Exclusive Lead Assigned</h2>
            <p style="color: #475569; font-size: 14px;">Hi ${escapeHtml(buyer.contactName)}, a new homeowner inquiry matching your coverage area has been assigned to <strong>${escapeHtml(buyer.companyName)}</strong>.</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #64748b;">Customer:</td><td style="font-weight: bold;">${escapeHtml(lead.customerName)}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Phone:</td><td style="font-weight: bold; color: #1F6BCB;">${escapeHtml(lead.customerPhone)}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">ZIP Code:</td><td>${escapeHtml(lead.zipCode)}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Service:</td><td>${escapeHtml(lead.serviceRequested)}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Urgency:</td><td>${escapeHtml(lead.urgency)}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Insurance:</td><td>${escapeHtml(lead.hasInsurance || "unknown")}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Notes:</td><td>${escapeHtml(lead.notes || "None")}</td></tr>
            </table>
            <p style="margin-top: 16px; font-size: 12px; color: #94a3b8;">Lead ID: ${escapeHtml(lead.id)} • Score: ${lead.leadScore}/100</p>
          </div>
        `,
      }),
    });
    return { sent: res.ok, statusCode: res.status };
  } catch {
    return { sent: false };
  }
}
