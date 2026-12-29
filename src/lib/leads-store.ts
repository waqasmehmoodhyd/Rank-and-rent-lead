import { promises as fs } from "fs";
import path from "path";

export type LeadChannel = "web_form" | "phone_call" | "click_to_call";
export type LeadStatus = "new" | "dispatched" | "qualified" | "disputed";

export interface ConsentSnapshot {
  pageUrl: string;
  ipAddress: string;
  userAgent: string;
  disclosureText: string;
  consentedAt: string;
}

export interface LeadRecord {
  id: string;
  assetDomain: string;
  city: string;
  niche: string;
  channel: LeadChannel;
  customerName: string;
  customerPhone: string;
  zipCode: string;
  serviceRequested: string;
  urgency: "emergency_now" | "today" | "quote_only";
  hasInsurance?: string;
  notes?: string;
  callDurationSeconds?: number;
  recordingUrl?: string;
  leadScore: number;
  status: LeadStatus;
  assignedBuyerId?: string;
  assignedBuyer: string;
  estimatedValueUsd: number;
  consent: ConsentSnapshot;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LEADS_FILE);
  } catch {
    await fs.writeFile(LEADS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function getAllLeads(): Promise<LeadRecord[]> {
  await ensureStore();
  const raw = await fs.readFile(LEADS_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw) as LeadRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function calculateLeadScore(input: {
  channel: LeadChannel;
  urgency: LeadRecord["urgency"];
  hasInsurance?: string;
  zipCode: string;
}): number {
  let score = 50;
  if (input.channel === "phone_call") score += 25;
  if (input.urgency === "emergency_now") score += 20;
  else if (input.urgency === "today") score += 10;
  if (input.hasInsurance === "yes") score += 15;
  if (/^\d{5}$/.test(input.zipCode.trim())) score += 5;
  return Math.min(100, score);
}

export async function saveLead(lead: Omit<LeadRecord, "id" | "createdAt">): Promise<{
  lead: LeadRecord;
  duplicate: boolean;
}> {
  const existing = await getAllLeads();
  const fifteenMinsAgo = Date.now() - 15 * 60 * 1000;

  const normalizedPhone = lead.customerPhone.replace(/\D/g, "");
  const dup = existing.find(
    (item) =>
      item.customerPhone.replace(/\D/g, "") === normalizedPhone &&
      item.serviceRequested === lead.serviceRequested &&
      new Date(item.createdAt).getTime() > fifteenMinsAgo
  );

  if (dup) {
    return { lead: dup, duplicate: true };
  }

  const newLead: LeadRecord = {
    ...lead,
    id: `LD-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };

  existing.unshift(newLead);
  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), "utf-8");
  return { lead: newLead, duplicate: false };
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<LeadRecord | null> {
  const existing = await getAllLeads();
  const idx = existing.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  existing[idx] = { ...existing[idx], status };
  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), "utf-8");
  return existing[idx];
}

export async function reassignLeadBuyer(
  id: string,
  buyerId: string,
  buyerName: string,
  priceUsd: number
): Promise<LeadRecord | null> {
  const existing = await getAllLeads();
  const idx = existing.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  existing[idx] = {
    ...existing[idx],
    assignedBuyerId: buyerId,
    assignedBuyer: buyerName,
    estimatedValueUsd: priceUsd,
    status: "dispatched",
  };
  await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), "utf-8");
  return existing[idx];
}

export async function deleteLead(id: string): Promise<boolean> {
  const existing = await getAllLeads();
  const filtered = existing.filter((l) => l.id !== id);
  if (filtered.length === existing.length) return false;
  await fs.writeFile(LEADS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}
