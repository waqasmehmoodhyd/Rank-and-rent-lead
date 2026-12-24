import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import {
  BuyerBillingModel,
  BuyerStatus,
  createBuyer,
  deleteBuyer,
  getAllBuyers,
  getAllDispatchLogs,
  updateBuyer,
} from "@/lib/buyers-store";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const [buyers, dispatchLogs] = await Promise.all([
    getAllBuyers(),
    getAllDispatchLogs(),
  ]);
  return NextResponse.json({ ok: true, buyers, dispatchLogs });
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      companyName?: string;
      contactName?: string;
      email?: string;
      phone?: string;
      webhookUrl?: string;
      niches?: string[];
      targetZips?: string[];
      pricePerLeadUsd?: number;
      monthlyRentUsd?: number;
      billingModel?: BuyerBillingModel;
      maxMonthlyLeads?: number;
      priority?: number;
    };

    if (!body.companyName?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Company name and email are required." },
        { status: 400 }
      );
    }

    const buyer = await createBuyer({
      companyName: body.companyName.trim(),
      contactName: body.contactName?.trim() || "Owner",
      email: body.email.trim(),
      phone: body.phone?.trim() || "",
      webhookUrl: body.webhookUrl?.trim() || "",
      niches: body.niches && body.niches.length > 0 ? body.niches : ["*"],
      targetZips: body.targetZips && body.targetZips.length > 0 ? body.targetZips : ["*"],
      pricePerLeadUsd: Number(body.pricePerLeadUsd) || 100,
      monthlyRentUsd: Number(body.monthlyRentUsd) || 1200,
      billingModel: body.billingModel || "pay_per_lead",
      maxMonthlyLeads: Number(body.maxMonthlyLeads) || 30,
      priority: Number(body.priority) || 2,
      status: "active",
    });

    return NextResponse.json({ ok: true, buyer });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid buyer payload" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as {
      id?: string;
      status?: BuyerStatus;
      pricePerLeadUsd?: number;
      maxMonthlyLeads?: number;
      priority?: number;
      webhookUrl?: string;
    };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "Missing buyer id" }, { status: 400 });
    }
    const { id, ...patch } = body;
    const updated = await updateBuyer(id, patch);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Buyer not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, buyer: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid update payload" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing buyer id" }, { status: 400 });
  }
  const deleted = await deleteBuyer(id);
  return NextResponse.json({ ok: deleted });
}
