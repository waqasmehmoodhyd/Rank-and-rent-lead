import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";
import { isAdminRequest } from "@/lib/admin-auth";
import { getAllBuyers } from "@/lib/buyers-store";
import { dispatchLeadToBuyer, findMatchingBuyer } from "@/lib/lead-router";
import {
  calculateLeadScore,
  deleteLead,
  getAllLeads,
  LeadStatus,
  reassignLeadBuyer,
  saveLead,
  updateLeadStatus,
} from "@/lib/leads-store";
import {
  createOrUpdateConversationFromLead,
  deleteConversationByLeadId,
} from "@/lib/conversations-store";

// Simple in-memory IP rate limiter: max 5 submissions per 10 minutes
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const leads = await getAllLeads();
  return NextResponse.json({
    ok: true,
    total: leads.length,
    leads,
  });
}

export async function POST(req: NextRequest) {
  try {
    const ipAddress =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    if (isRateLimited(ipAddress)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes before submitting again." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      customerName?: string;
      customerPhone?: string;
      zipCode?: string;
      serviceRequested?: string;
      urgency?: "emergency_now" | "today" | "quote_only";
      hasInsurance?: string;
      notes?: string;
      pageUrl?: string;
      consentAccepted?: boolean;
      website?: string; // Honeypot field
    };

    // Silently reject bots that fill the hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        duplicate: false,
        leadId: "LD-FILTERED",
        message: "Request received!",
      });
    }

    const customerName = (body.customerName || "").trim().slice(0, 120);
    const customerPhone = (body.customerPhone || "").trim().slice(0, 30);
    const zipCode = (body.zipCode || "").trim().slice(0, 12);
    const serviceRequested = (
      body.serviceRequested || siteConfig.niche.primaryService
    )
      .trim()
      .slice(0, 120);
    const urgency = body.urgency || "emergency_now";

    if (!customerName || customerPhone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name and a valid phone number." },
        { status: 400 }
      );
    }

    if (body.consentAccepted !== true) {
      return NextResponse.json(
        { ok: false, error: "Please check the consent box to be matched with a local specialist." },
        { status: 400 }
      );
    }

    const userAgent = req.headers.get("user-agent") || "unknown";

    const leadScore = calculateLeadScore({
      channel: "web_form",
      urgency,
      hasInsurance: body.hasInsurance,
      zipCode,
    });

    const matchedBuyer = await findMatchingBuyer({
      niche: siteConfig.niche.primaryService,
      serviceRequested,
      zipCode,
    });

    const { lead, duplicate } = await saveLead({
      assetDomain: siteConfig.brand.domain,
      city: `${siteConfig.location.city}, ${siteConfig.location.state}`,
      niche: siteConfig.niche.primaryService,
      channel: "web_form",
      customerName,
      customerPhone,
      zipCode: zipCode || "N/A",
      serviceRequested,
      urgency,
      hasInsurance: body.hasInsurance || "unknown",
      notes: (body.notes || "").trim().slice(0, 600),
      leadScore,
      status: matchedBuyer ? "dispatched" : "new",
      assignedBuyerId: matchedBuyer?.id,
      assignedBuyer: matchedBuyer
        ? matchedBuyer.companyName
        : "Unassigned (No Active Buyer Match)",
      estimatedValueUsd: matchedBuyer
        ? matchedBuyer.pricePerLeadUsd
        : urgency === "emergency_now"
        ? 75
        : 55,
      consent: {
        pageUrl: body.pageUrl || `https://${siteConfig.brand.domain}/`,
        ipAddress,
        userAgent,
        disclosureText: siteConfig.tcpaConsentText,
        consentedAt: new Date().toISOString(),
      },
    });

    if (!duplicate) {
      await createOrUpdateConversationFromLead(lead);
      await dispatchLeadToBuyer(lead, matchedBuyer);
    }

    return NextResponse.json({
      ok: true,
      duplicate,
      leadId: lead.id,
      leadScore: lead.leadScore,
      assignedBuyer: lead.assignedBuyer,
      message: duplicate
        ? "We already received your request—your matched local specialist has your details."
        : "Request received! Your details have been matched and forwarded to a vetted local specialist.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      id?: string;
      status?: LeadStatus;
      reassignBuyerId?: string;
    };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "Missing lead id" }, { status: 400 });
    }

    if (body.reassignBuyerId) {
      const buyers = await getAllBuyers();
      const target = buyers.find((b) => b.id === body.reassignBuyerId);
      if (!target) {
        return NextResponse.json({ ok: false, error: "Buyer not found" }, { status: 404 });
      }
      const updated = await reassignLeadBuyer(
        body.id,
        target.id,
        target.companyName,
        target.pricePerLeadUsd
      );
      if (!updated) {
        return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
      }
      await dispatchLeadToBuyer(updated, target);
      return NextResponse.json({ ok: true, lead: updated });
    }

    if (!body.status) {
      return NextResponse.json({ ok: false, error: "Missing status" }, { status: 400 });
    }
    const updated = await updateLeadStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, lead: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid update request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing lead id" }, { status: 400 });
  }
  const deleted = await deleteLead(id);
  if (deleted) {
    await deleteConversationByLeadId(id);
  }
  return NextResponse.json({ ok: deleted });
}
