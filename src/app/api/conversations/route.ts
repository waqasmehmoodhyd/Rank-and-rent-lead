import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getAllLeads } from "@/lib/leads-store";
import {
  appendConversationMessage,
  createOrUpdateConversationFromLead,
  generateAiDraftSuggestion,
  getAllConversations,
  markConversationRead,
} from "@/lib/conversations-store";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [leads, existing] = await Promise.all([
    getAllLeads(),
    getAllConversations(),
  ]);

  // Ensure every lead has an AI-initialized conversation thread
  const existingIds = new Set(existing.map((c) => c.leadId));
  for (const lead of leads) {
    if (!existingIds.has(lead.id)) {
      await createOrUpdateConversationFromLead(lead);
    }
  }

  const conversations = await getAllConversations();
  return NextResponse.json({ ok: true, conversations });
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      action?: "reply" | "mark_read" | "ai_draft";
      leadId?: string;
      text?: string;
      channel?: "email" | "internal_note";
    };

    if (!body.leadId) {
      return NextResponse.json({ ok: false, error: "Missing leadId" }, { status: 400 });
    }

    if (body.action === "mark_read") {
      await markConversationRead(body.leadId);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "ai_draft") {
      const threads = await getAllConversations();
      const thread = threads.find((t) => t.leadId === body.leadId);
      if (!thread) {
        return NextResponse.json({ ok: false, error: "Conversation not found" }, { status: 404 });
      }
      return NextResponse.json({
        ok: true,
        draft: generateAiDraftSuggestion(thread),
      });
    }

    if (!body.text?.trim()) {
      return NextResponse.json({ ok: false, error: "Message cannot be empty" }, { status: 400 });
    }

    const updated = await appendConversationMessage({
      leadId: body.leadId,
      sender: "operator",
      channel: body.channel || "email",
      text: body.text.trim(),
    });

    if (!updated) {
      return NextResponse.json({ ok: false, error: "Conversation not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, conversation: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
