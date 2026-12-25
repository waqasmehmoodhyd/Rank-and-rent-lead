import {
  addDispatchLog,
  BuyerRecord,
  getAllBuyers,
  updateBuyer,
} from "./buyers-store";
import type { LeadRecord } from "./leads-store";
import {
  isEmailConfigured,
  sendBuyerEmailAlert,
  sendOperatorLeadAlert,
} from "./notifier";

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

export async function dispatchLeadToBuyer(
  lead: LeadRecord,
  buyer: BuyerRecord | null
): Promise<{ delivered: boolean }> {
  let anyExternalSent = false;

  // 1. Always notify operator inbox (contact@dryboise.com) when email is configured
  if (isEmailConfigured()) {
    const opRes = await sendOperatorLeadAlert(lead);
    await addDispatchLog({
      leadId: lead.id,
      buyerId: "OPERATOR",
      buyerName: process.env.ADMIN_NOTIFY_EMAIL?.trim() || "contact@dryboise.com",
      method: "email",
      deliveryStatus: opRes.sent ? "delivered" : "failed",
      responseCode: opRes.statusCode,
    });
    if (opRes.sent) anyExternalSent = true;
  }

  if (!buyer) {
    return { delivered: anyExternalSent };
  }

  await updateBuyer(buyer.id, {
    leadsAssignedThisMonth: buyer.leadsAssignedThisMonth + 1,
  });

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
      if (res.ok) anyExternalSent = true;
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

  if (isEmailConfigured() && buyer.email && !buyer.email.endsWith(".example.com")) {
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

  if (!targetWebhook && !isEmailConfigured()) {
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
