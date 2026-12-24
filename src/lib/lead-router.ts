import {
  addDispatchLog,
  BuyerRecord,
  getAllBuyers,
  updateBuyer,
} from "./buyers-store";
import type { LeadRecord } from "./leads-store";
import { sendBuyerEmailAlert } from "./notifier";

/**
 * Matches an incoming lead to the highest-priority active Buyer
 * who covers the requested niche + ZIP code and has remaining capacity.
 */
export async function findMatchingBuyer(input: {
  niche: string;
  serviceRequested: string;
  zipCode: string;
}): Promise<BuyerRecord | null> {
  const buyers = await getAllBuyers();
  const cleanZip = input.zipCode.trim();

  const eligible = buyers
    .filter((b) => b.status === "active")
    .filter((b) => b.leadsAssignedThisMonth < b.maxMonthlyLeads)
    .filter((b) => {
      if (b.niches.length === 0 || b.niches.includes("*")) return true;
      return (
        b.niches.includes(input.serviceRequested) || b.niches.includes(input.niche)
      );
    })
    .filter((b) => {
      if (b.targetZips.length === 0 || b.targetZips.includes("*")) return true;
      return b.targetZips.includes(cleanZip);
    })
    .sort((a, b) => a.priority - b.priority);

  return eligible[0] || null;
}

/**
 * Dispatches a lead to the matched Buyer (Webhook + Email if configured,
 * otherwise queues in the Buyer's internal portal) and increments buyer usage.
 */
export async function dispatchLeadToBuyer(
  lead: LeadRecord,
  buyer: BuyerRecord
): Promise<{ delivered: boolean; statusCode?: number }> {
  await updateBuyer(buyer.id, {
    leadsAssignedThisMonth: buyer.leadsAssignedThisMonth + 1,
  });

  let anyExternalSent = false;
  const targetWebhook = buyer.webhookUrl?.trim() || process.env.LEAD_WEBHOOK_URL?.trim();

  if (targetWebhook) {
    try {
      const res = await fetch(targetWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "lead.assigned",
          buyer: {
            id: buyer.id,
            companyName: buyer.companyName,
            email: buyer.email,
          },
          lead,
        }),
      });
      await addDispatchLog({
        leadId: lead.id,
        buyerId: buyer.id,
        buyerName: buyer.companyName,
        method: "webhook",
        deliveryStatus: res.ok ? "delivered" : "failed",
        responseCode: res.status,
      });
      anyExternalSent = res.ok;
    } catch {
      await addDispatchLog({
        leadId: lead.id,
        buyerId: buyer.id,
        buyerName: buyer.companyName,
        method: "webhook",
        deliveryStatus: "failed",
      });
    }
  }

  if (process.env.RESEND_API_KEY?.trim() && buyer.email) {
    const emailRes = await sendBuyerEmailAlert(lead, buyer);
    await addDispatchLog({
      leadId: lead.id,
      buyerId: buyer.id,
      buyerName: buyer.companyName,
      method: "email",
      deliveryStatus: emailRes.sent ? "delivered" : "failed",
      responseCode: emailRes.statusCode,
    });
    if (emailRes.sent) anyExternalSent = true;
  }

  if (!targetWebhook && !process.env.RESEND_API_KEY?.trim()) {
    await addDispatchLog({
      leadId: lead.id,
      buyerId: buyer.id,
      buyerName: buyer.companyName,
      method: "internal_queue",
      deliveryStatus: "queued",
    });
    return { delivered: true };
  }

  return { delivered: anyExternalSent };
}
