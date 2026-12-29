import { promises as fs } from "fs";
import path from "path";
import type { LeadRecord } from "./leads-store";

export type MessageSender = "customer" | "ai_bot" | "operator";
export type MessageChannel = "web_form" | "email" | "internal_note";

export interface ConversationMessage {
  id: string;
  sender: MessageSender;
  channel: MessageChannel;
  text: string;
  sentAt: string;
}

export interface ConversationThread {
  leadId: string;
  customerName: string;
  customerPhone: string;
  zipCode: string;
  serviceRequested: string;
  assignedBuyer: string;
  unread: boolean;
  aiHandled: boolean;
  messages: ConversationMessage[];
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const CONV_FILE = path.join(DATA_DIR, "conversations.json");

async function ensureConvStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(CONV_FILE);
  } catch {
    await fs.writeFile(CONV_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function getAllConversations(): Promise<ConversationThread[]> {
  await ensureConvStore();
  const raw = await fs.readFile(CONV_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw) as ConversationThread[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function generateAiAutoPilotReply(lead: LeadRecord): string {
  const firstName = lead.customerName.split(" ")[0] || "there";
  return `Hi ${firstName}, DryBoise AI Assistant here! We received your ${lead.serviceRequested} request for ZIP ${lead.zipCode}. Your inquiry has been matched with ${lead.assignedBuyer}, who will contact you directly at ${lead.customerPhone}. Tip: If safe, shut off the main water valve and take photos for insurance before cleanup begins.`;
}

export function generateAiDraftSuggestion(thread: ConversationThread): string {
  const firstName = thread.customerName.split(" ")[0] || "there";
  return `Hi ${firstName}, just checking in from DryBoise regarding your ${thread.serviceRequested} inquiry in ${thread.zipCode}. Has ${thread.assignedBuyer} connected with you yet? Let us know if you need any help with your free moisture inspection or insurance documentation.`;
}

export async function createOrUpdateConversationFromLead(
  lead: LeadRecord
): Promise<ConversationThread> {
  const threads = await getAllConversations();
  const now = new Date().toISOString();

  const initialMessages: ConversationMessage[] = [
    {
      id: `MSG-${Date.now().toString(36).toUpperCase()}-1`,
      sender: "customer",
      channel: "web_form",
      text: `Service: ${lead.serviceRequested} | ZIP: ${lead.zipCode} | Urgency: ${lead.urgency} | Insurance: ${lead.hasInsurance || "unknown"}${lead.notes ? ` | Notes: ${lead.notes}` : ""}`,
      sentAt: lead.createdAt || now,
    },
    {
      id: `MSG-${Date.now().toString(36).toUpperCase()}-2`,
      sender: "ai_bot",
      channel: "email",
      text: generateAiAutoPilotReply(lead),
      sentAt: now,
    },
  ];

  const existingIdx = threads.findIndex((t) => t.leadId === lead.id);
  if (existingIdx !== -1) {
    threads[existingIdx].assignedBuyer = lead.assignedBuyer;
    threads[existingIdx].updatedAt = now;
    await fs.writeFile(CONV_FILE, JSON.stringify(threads, null, 2), "utf-8");
    return threads[existingIdx];
  }

  const newThread: ConversationThread = {
    leadId: lead.id,
    customerName: lead.customerName,
    customerPhone: lead.customerPhone,
    zipCode: lead.zipCode,
    serviceRequested: lead.serviceRequested,
    assignedBuyer: lead.assignedBuyer,
    unread: true,
    aiHandled: true,
    messages: initialMessages,
    updatedAt: now,
  };

  threads.unshift(newThread);
  await fs.writeFile(CONV_FILE, JSON.stringify(threads, null, 2), "utf-8");
  return newThread;
}

export async function appendConversationMessage(input: {
  leadId: string;
  sender: MessageSender;
  channel: MessageChannel;
  text: string;
}): Promise<ConversationThread | null> {
  const threads = await getAllConversations();
  const idx = threads.findIndex((t) => t.leadId === input.leadId);
  if (idx === -1) return null;

  const msg: ConversationMessage = {
    id: `MSG-${Date.now().toString(36).toUpperCase()}`,
    sender: input.sender,
    channel: input.channel,
    text: input.text,
    sentAt: new Date().toISOString(),
  };

  threads[idx].messages.push(msg);
  threads[idx].unread = false;
  threads[idx].updatedAt = msg.sentAt;
  await fs.writeFile(CONV_FILE, JSON.stringify(threads, null, 2), "utf-8");
  return threads[idx];
}

export async function markConversationRead(leadId: string): Promise<void> {
  const threads = await getAllConversations();
  const idx = threads.findIndex((t) => t.leadId === leadId);
  if (idx === -1) return;
  threads[idx].unread = false;
  await fs.writeFile(CONV_FILE, JSON.stringify(threads, null, 2), "utf-8");
}

export async function deleteConversationByLeadId(leadId: string): Promise<void> {
  const threads = await getAllConversations();
  const filtered = threads.filter((t) => t.leadId !== leadId);
  await fs.writeFile(CONV_FILE, JSON.stringify(filtered, null, 2), "utf-8");
}
