import { promises as fs } from "fs";
import path from "path";

export type BuyerBillingModel = "pay_per_lead" | "monthly_rent";
export type BuyerStatus = "active" | "paused";

export interface BuyerRecord {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  webhookUrl?: string;
  niches: string[];
  targetZips: string[]; // empty array or ["*"] = accepts all ZIPs in city
  pricePerLeadUsd: number;
  monthlyRentUsd: number;
  billingModel: BuyerBillingModel;
  maxMonthlyLeads: number;
  leadsAssignedThisMonth: number;
  priority: number; // lower number = higher priority (1 = primary)
  status: BuyerStatus;
  createdAt: string;
}

export interface DispatchLogRecord {
  id: string;
  leadId: string;
  buyerId: string;
  buyerName: string;
  method: "webhook" | "email" | "internal_queue";
  deliveryStatus: "delivered" | "queued" | "failed";
  responseCode?: number;
  dispatchedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const BUYERS_FILE = path.join(DATA_DIR, "buyers.json");
const DISPATCH_FILE = path.join(DATA_DIR, "dispatch_logs.json");

const DEFAULT_BUYERS: BuyerRecord[] = [
  {
    id: "BYR-PRIMARY-01",
    companyName: "Boise Pro Restoration LLC",
    contactName: "Mike Reynolds",
    email: "mike@boiseprorestoration.example.com",
    phone: "(208) 555-0199",
    webhookUrl: "",
    niches: ["Water Damage Restoration", "Emergency Water Extraction", "Burst Pipe & Freeze Cleanup", "Sewage Backup & Biohazard Cleanup", "Mold Remediation & Drying"],
    targetZips: ["*"],
    pricePerLeadUsd: 125,
    monthlyRentUsd: 1500,
    billingModel: "pay_per_lead",
    maxMonthlyLeads: 40,
    leadsAssignedThisMonth: 0,
    priority: 1,
    status: "active",
    createdAt: "2026-12-16T00:00:00.000Z",
  },
];

async function ensureBuyersStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(BUYERS_FILE);
  } catch {
    await fs.writeFile(BUYERS_FILE, JSON.stringify(DEFAULT_BUYERS, null, 2), "utf-8");
  }
  try {
    await fs.access(DISPATCH_FILE);
  } catch {
    await fs.writeFile(DISPATCH_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function getAllBuyers(): Promise<BuyerRecord[]> {
  await ensureBuyersStore();
  const raw = await fs.readFile(BUYERS_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw) as BuyerRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function createBuyer(
  input: Omit<BuyerRecord, "id" | "leadsAssignedThisMonth" | "createdAt">
): Promise<BuyerRecord> {
  const buyers = await getAllBuyers();
  const newBuyer: BuyerRecord = {
    ...input,
    id: `BYR-${Date.now().toString(36).toUpperCase()}`,
    leadsAssignedThisMonth: 0,
    createdAt: new Date().toISOString(),
  };
  buyers.push(newBuyer);
  await fs.writeFile(BUYERS_FILE, JSON.stringify(buyers, null, 2), "utf-8");
  return newBuyer;
}

export async function updateBuyer(
  id: string,
  patch: Partial<Omit<BuyerRecord, "id" | "createdAt">>
): Promise<BuyerRecord | null> {
  const buyers = await getAllBuyers();
  const idx = buyers.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  buyers[idx] = { ...buyers[idx], ...patch };
  await fs.writeFile(BUYERS_FILE, JSON.stringify(buyers, null, 2), "utf-8");
  return buyers[idx];
}

export async function deleteBuyer(id: string): Promise<boolean> {
  const buyers = await getAllBuyers();
  const filtered = buyers.filter((b) => b.id !== id);
  if (filtered.length === buyers.length) return false;
  await fs.writeFile(BUYERS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}

export async function getAllDispatchLogs(): Promise<DispatchLogRecord[]> {
  await ensureBuyersStore();
  const raw = await fs.readFile(DISPATCH_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw) as DispatchLogRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function addDispatchLog(
  log: Omit<DispatchLogRecord, "id" | "dispatchedAt">
): Promise<DispatchLogRecord> {
  const logs = await getAllDispatchLogs();
  const entry: DispatchLogRecord = {
    ...log,
    id: `DSP-${Date.now().toString(36).toUpperCase()}`,
    dispatchedAt: new Date().toISOString(),
  };
  logs.unshift(entry);
  await fs.writeFile(DISPATCH_FILE, JSON.stringify(logs, null, 2), "utf-8");
  return entry;
}
