"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  ShieldCheck,
  Users,
  Send,
  Plus,
  PauseCircle,
  PlayCircle,
  Trash2,
  Lock,
  LogOut,
  MessageSquare,
  LayoutDashboard,
  Search,
  Bot,
  Sparkles,
  ExternalLink,
  X,
} from "lucide-react";
import type { LeadRecord, LeadStatus } from "@/lib/leads-store";
import type { BuyerRecord, DispatchLogRecord } from "@/lib/buyers-store";
import type { ConversationThread } from "@/lib/conversations-store";
import { siteConfig } from "@/config/site.config";

type AdminNav = "leads" | "conversations" | "buyers" | "dispatch";
type TimeFilter = "all" | "today" | "7d" | "30d";
type ConvFilter = "all" | "unread" | "ai";

const AVATAR_COLORS = [
  "bg-indigo-600",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-rose-600",
  "bg-sky-600",
  "bg-violet-600",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatTimeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function AdminLeadsPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeNav, setActiveNav] = useState<AdminNav>("leads");
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [buyers, setBuyers] = useState<BuyerRecord[]>([]);
  const [dispatchLogs, setDispatchLogs] = useState<DispatchLogRecord[]>([]);
  const [conversations, setConversations] = useState<ConversationThread[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Conversations state
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [convFilter, setConvFilter] = useState<ConvFilter>("all");
  const [replyText, setReplyText] = useState("");
  const [replyChannel, setReplyChannel] = useState<"email" | "internal_note">("email");
  const [sendingReply, setSendingReply] = useState(false);

  // Add Lead modal
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadPhone, setNewLeadPhone] = useState("");
  const [newLeadZip, setNewLeadZip] = useState("83702");
  const [newLeadService, setNewLeadService] = useState(
    siteConfig.services[0]?.title || siteConfig.niche.primaryService
  );

  // Add Buyer form
  const [showAddBuyer, setShowAddBuyer] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [targetZips, setTargetZips] = useState("*");
  const [pricePerLeadUsd, setPricePerLeadUsd] = useState("75");
  const [maxMonthlyLeads, setMaxMonthlyLeads] = useState("30");
  const [priority, setPriority] = useState("1");

  async function fetchAll() {
    setLoading(true);
    try {
      const [leadsRes, buyersRes, convRes] = await Promise.all([
        fetch("/api/leads/"),
        fetch("/api/buyers/"),
        fetch("/api/conversations/"),
      ]);
      if (leadsRes.status === 401 || buyersRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      const leadsData = (await leadsRes.json()) as { ok: boolean; leads?: LeadRecord[] };
      const buyersData = (await buyersRes.json()) as {
        ok: boolean;
        buyers?: BuyerRecord[];
        dispatchLogs?: DispatchLogRecord[];
      };
      const convData = (await convRes.json()) as {
        ok: boolean;
        conversations?: ConversationThread[];
      };
      if (leadsData.ok && leadsData.leads) setLeads(leadsData.leads);
      if (buyersData.ok && buyersData.buyers) setBuyers(buyersData.buyers);
      if (buyersData.ok && buyersData.dispatchLogs) setDispatchLogs(buyersData.dispatchLogs);
      if (convData.ok && convData.conversations) {
        setConversations(convData.conversations);
        if (!selectedLeadId && convData.conversations.length > 0) {
          setSelectedLeadId(convData.conversations[0].leadId);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch("/api/admin/login/")
      .then((r) => r.json())
      .then((d: { authenticated?: boolean }) => {
        const isAuthed = Boolean(d.authenticated);
        setAuthenticated(isAuthed);
        setAuthChecked(true);
        if (isAuthed) fetchAll();
      })
      .catch(() => setAuthChecked(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loginUser, password: loginPass }),
    });
    const data = (await res.json()) as { ok: boolean; error?: string };
    if (data.ok) {
      setAuthenticated(true);
      setLoginPass("");
      await fetchAll();
    } else {
      setLoginError(data.error || "Invalid credentials.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout/", { method: "POST" });
    setAuthenticated(false);
    setLeads([]);
    setBuyers([]);
    setDispatchLogs([]);
    setConversations([]);
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    await fetch("/api/leads/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  async function handleReassignBuyer(leadId: string, reassignBuyerId: string) {
    if (!reassignBuyerId) return;
    await fetch("/api/leads/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: leadId, reassignBuyerId }),
    });
    await fetchAll();
  }

  async function handleDeleteLead(id: string) {
    if (!confirm("Delete this lead and its conversation permanently?")) return;
    await fetch(`/api/leads/?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (selectedLeadId === id) setSelectedLeadId(null);
    await fetchAll();
  }

  async function handleAddManualLead(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/leads/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: newLeadName,
        customerPhone: newLeadPhone,
        zipCode: newLeadZip,
        serviceRequested: newLeadService,
        urgency: "emergency_now",
        hasInsurance: "yes",
        consentAccepted: true,
        pageUrl: `https://${siteConfig.brand.domain}/admin/`,
      }),
    });
    const data = (await res.json()) as { ok: boolean };
    if (data.ok) {
      setNewLeadName("");
      setNewLeadPhone("");
      setShowAddLead(false);
      await fetchAll();
    }
  }

  async function handleOpenConversation(leadId: string) {
    setSelectedLeadId(leadId);
    setActiveNav("conversations");
    await fetch("/api/conversations/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "mark_read", leadId }),
    });
    setConversations((prev) =>
      prev.map((c) => (c.leadId === leadId ? { ...c, unread: false } : c))
    );
  }

  async function handleAiDraft() {
    if (!selectedLeadId) return;
    const res = await fetch("/api/conversations/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "ai_draft", leadId: selectedLeadId }),
    });
    const data = (await res.json()) as { ok: boolean; draft?: string };
    if (data.ok && data.draft) setReplyText(data.draft);
  }

  async function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedLeadId || !replyText.trim()) return;
    setSendingReply(true);
    try {
      const res = await fetch("/api/conversations/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reply",
          leadId: selectedLeadId,
          text: replyText,
          channel: replyChannel,
        }),
      });
      const data = (await res.json()) as { ok: boolean; conversation?: ConversationThread };
      if (data.ok && data.conversation) {
        setConversations((prev) =>
          prev.map((c) => (c.leadId === selectedLeadId ? data.conversation! : c))
        );
        setReplyText("");
      }
    } finally {
      setSendingReply(false);
    }
  }

  async function handleAddBuyer(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/buyers/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName,
        contactName,
        email,
        phone,
        webhookUrl,
        targetZips: targetZips
          .split(",")
          .map((z) => z.trim())
          .filter(Boolean),
        pricePerLeadUsd: Number(pricePerLeadUsd),
        maxMonthlyLeads: Number(maxMonthlyLeads),
        priority: Number(priority),
      }),
    });
    const data = (await res.json()) as { ok: boolean };
    if (data.ok) {
      setCompanyName("");
      setContactName("");
      setEmail("");
      setPhone("");
      setWebhookUrl("");
      setShowAddBuyer(false);
      await fetchAll();
    }
  }

  async function handleToggleBuyer(buyer: BuyerRecord) {
    const nextStatus = buyer.status === "active" ? "paused" : "active";
    await fetch("/api/buyers/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: buyer.id, status: nextStatus }),
    });
    await fetchAll();
  }

  async function handleDeleteBuyer(id: string) {
    if (!confirm("Delete this buyer?")) return;
    await fetch(`/api/buyers/?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await fetchAll();
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">
        Verifying operator session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#012348] px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl space-y-4"
        >
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F1FD] text-[#1F6BCB]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-3 text-xl font-extrabold text-[#012348]">
              {siteConfig.brand.name} Operator Hub
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Authorized personnel only. Sign in to manage leads &amp; conversations.
            </p>
          </div>

          {loginError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
              {loginError}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Username</label>
            <input
              type="text"
              required
              autoComplete="username"
              value={loginUser}
              onChange={(e) => setLoginUser(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1F6BCB]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1F6BCB]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#FF6900] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#e55e00] cursor-pointer"
          >
            Sign In to Hub
          </button>

          <div className="text-center">
            <Link href="/" className="text-xs font-semibold text-[#1F6BCB] hover:underline">
              ← Return to {siteConfig.brand.domain}
            </Link>
          </div>
        </form>
      </div>
    );
  }

  const nowMs = Date.now();
  const filteredLeads = leads.filter((l) => {
    if (statusFilter !== "all" && l.status !== statusFilter) return false;
    if (timeFilter !== "all") {
      const ageDays = (nowMs - new Date(l.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      if (timeFilter === "today" && ageDays > 1) return false;
      if (timeFilter === "7d" && ageDays > 7) return false;
      if (timeFilter === "30d" && ageDays > 30) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        l.customerName.toLowerCase().includes(q) ||
        l.customerPhone.toLowerCase().includes(q) ||
        l.zipCode.toLowerCase().includes(q) ||
        l.serviceRequested.toLowerCase().includes(q) ||
        l.assignedBuyer.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredConversations = conversations.filter((c) => {
    if (convFilter === "unread" && !c.unread) return false;
    if (convFilter === "ai" && !c.aiHandled) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.customerName.toLowerCase().includes(q) ||
        c.customerPhone.toLowerCase().includes(q) ||
        c.zipCode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeConversation = conversations.find((c) => c.leadId === selectedLeadId) || null;
  const activeLead = leads.find((l) => l.id === selectedLeadId) || null;

  const totalValue = leads
    .filter((l) => l.status !== "disputed")
    .reduce((sum, l) => sum + (l.estimatedValueUsd || 0), 0);
  const newTodayCount = leads.filter(
    (l) => nowMs - new Date(l.createdAt).getTime() <= 24 * 60 * 60 * 1000
  ).length;
  const waitingCount = leads.filter((l) => l.status === "new").length;
  const qualifiedCount = leads.filter((l) => l.status === "qualified").length;
  const unreadConvCount = conversations.filter((c) => c.unread).length;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* LEFT SIDEBAR */}
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-slate-200 bg-white md:flex">
        <div>
          <div className="border-b border-slate-100 px-5 py-4">
            <div className="text-lg font-extrabold tracking-tight text-[#012348]">
              {siteConfig.brand.name}
            </div>
            <div className="text-[11px] font-semibold text-slate-400">
              Boise Lead &amp; AI CRM
            </div>
          </div>

          <nav className="space-y-1 p-3 text-xs font-semibold">
            <button
              onClick={() => setActiveNav("leads")}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 cursor-pointer ${
                activeNav === "leads"
                  ? "bg-[#E8F1FD] text-[#1F6BCB] font-bold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="h-4 w-4" />
                Leads Dashboard
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                {leads.length}
              </span>
            </button>

            <button
              onClick={() => setActiveNav("conversations")}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 cursor-pointer ${
                activeNav === "conversations"
                  ? "bg-[#E8F1FD] text-[#1F6BCB] font-bold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4" />
                Conversations
              </span>
              {unreadConvCount > 0 && (
                <span className="rounded-full bg-[#FF6900] px-2 py-0.5 text-[10px] font-bold text-white">
                  {unreadConvCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveNav("buyers")}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 cursor-pointer ${
                activeNav === "buyers"
                  ? "bg-[#E8F1FD] text-[#1F6BCB] font-bold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Users className="h-4 w-4" />
                Buyers &amp; Contractors
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                {buyers.length}
              </span>
            </button>

            <button
              onClick={() => setActiveNav("dispatch")}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 cursor-pointer ${
                activeNav === "dispatch"
                  ? "bg-[#E8F1FD] text-[#1F6BCB] font-bold"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Send className="h-4 w-4" />
                Dispatch Logs
              </span>
            </button>
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-100 p-3 text-xs">
          <Link
            href="/"
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>Live Site ({siteConfig.brand.domain})</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* TOP BAR */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads, phones, ZIPs, buyers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs outline-none focus:border-[#1F6BCB] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 sm:inline-flex">
              <Bot className="h-3.5 w-3.5" />
              AI Auto-Pilot ON
            </span>
            <button
              onClick={fetchAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowAddLead(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6900] px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#e55e00] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Lead
            </button>
          </div>
        </header>

        {/* MOBILE NAV */}
        <div className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {(["leads", "conversations", "buyers", "dispatch"] as AdminNav[]).map((t) => (
            <button
              key={t}
              onClick={() => setActiveNav(t)}
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                activeNav === t ? "bg-[#012348] text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* VIEW 1: LEADS DASHBOARD */}
        {activeNav === "leads" && (
          <main className="flex-1 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-extrabold text-[#012348]">Leads Dashboard</h1>
                <p className="text-xs text-slate-500">
                  Every incoming Boise inquiry, AI response status, and contractor assignment.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 text-xs">
                  {(["all", "today", "7d", "30d"] as TimeFilter[]).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeFilter(tf)}
                      className={`rounded-full px-3 py-1 font-semibold cursor-pointer ${
                        timeFilter === tf ? "bg-[#012348] text-white" : "text-slate-600"
                      }`}
                    >
                      {tf === "all" ? "All" : tf === "today" ? "Today" : tf}
                    </button>
                  ))}
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="dispatched">Dispatched</option>
                  <option value="qualified">Qualified</option>
                  <option value="disputed">Disputed</option>
                </select>
              </div>
            </div>

            {/* KPI STRIP */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold uppercase text-slate-400">New Today</div>
                <div className="mt-1 text-2xl font-extrabold text-[#012348]">{newTodayCount}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold uppercase text-slate-400">Waiting Contact</div>
                <div className="mt-1 text-2xl font-extrabold text-[#FF6900]">{waitingCount}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold uppercase text-slate-400">AI Auto-Pilot</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-600">
                  {conversations.filter((c) => c.aiHandled).length}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-[11px] font-bold uppercase text-slate-400">Qualified</div>
                <div className="mt-1 text-2xl font-extrabold text-[#1F6BCB]">{qualifiedCount}</div>
              </div>
              <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-1">
                <div className="text-[11px] font-bold uppercase text-slate-400">Pipeline Value</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-700">${totalValue}</div>
              </div>
            </div>

            {/* LEAD ROWS (Screenshot 1 Style) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-[#012348]">Recent Leads</span>
                  <span className="rounded-full bg-[#E8F1FD] px-2.5 py-0.5 text-[11px] font-bold text-[#1F6BCB]">
                    {filteredLeads.length} shown
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  TCPA Consent Logged
                </span>
              </div>

              {filteredLeads.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  No leads match this filter yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredLeads.map((lead, idx) => {
                    const colorClass = AVATAR_COLORS[idx % AVATAR_COLORS.length];
                    return (
                      <div
                        key={lead.id}
                        className="flex flex-col justify-between gap-3 px-5 py-3.5 transition hover:bg-slate-50/70 lg:flex-row lg:items-center"
                      >
                        {/* Left: Avatar + Name */}
                        <div className="flex items-center gap-3 min-w-[210px]">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${colorClass}`}
                          >
                            {getInitials(lead.customerName)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-[#012348]">
                                {lead.customerName}
                              </span>
                              {lead.status === "new" && (
                                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                                  New
                                </span>
                              )}
                              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                AI Replied
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {formatTimeAgo(lead.createdAt)} • {lead.customerPhone}
                            </div>
                          </div>
                        </div>

                        {/* Middle: Service + ZIP */}
                        <div className="min-w-[180px]">
                          <div className="text-xs font-bold text-slate-800">
                            {lead.serviceRequested}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            ZIP: {lead.zipCode} • Score: {lead.leadScore}/100
                          </div>
                        </div>

                        {/* Middle-Right: Assigned Buyer */}
                        <div className="min-w-[190px]">
                          <div className="text-xs font-bold text-[#012348]">
                            {lead.assignedBuyer}
                          </div>
                          <div className="text-[11px] font-semibold text-emerald-700">
                            ${lead.estimatedValueUsd} •{" "}
                            <span className="text-slate-500 font-normal">
                              {lead.status === "new" ? "Waiting contact" : lead.status}
                            </span>
                          </div>
                        </div>

                        {/* Actions: Open Chat + Status + Delete */}
                        <div className="flex items-center gap-2">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700"
                          >
                            <option value="new">new</option>
                            <option value="dispatched">dispatched</option>
                            <option value="qualified">qualified</option>
                            <option value="disputed">disputed</option>
                          </select>

                          <button
                            onClick={() => handleOpenConversation(lead.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#012348] hover:border-[#1F6BCB] hover:text-[#1F6BCB] cursor-pointer"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            Open
                          </button>

                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            title="Delete Lead"
                            className="rounded-lg border border-red-100 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </main>
        )}

        {/* VIEW 2: 3-PANE CONVERSATIONS MESSENGER (Screenshot 2 Style) */}
        {activeNav === "conversations" && (
          <main className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-12">
            {/* LEFT PANE: THREAD LIST */}
            <div className="flex flex-col border-r border-slate-200 bg-white lg:col-span-4">
              <div className="border-b border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-[#012348]">Conversations</h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    <Bot className="h-3 w-3" />
                    Auto-Pilot on
                  </span>
                </div>

                <div className="mt-3 flex gap-1.5 text-[11px]">
                  {(["all", "unread", "ai"] as ConvFilter[]).map((cf) => (
                    <button
                      key={cf}
                      onClick={() => setConvFilter(cf)}
                      className={`rounded-full px-3 py-1 font-bold cursor-pointer ${
                        convFilter === cf
                          ? "bg-[#012348] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {cf === "all" ? "All" : cf === "unread" ? "Unread" : "AI Replied"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[calc(100vh-180px)]">
                {filteredConversations.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    No conversations yet.
                  </div>
                ) : (
                  filteredConversations.map((conv, idx) => {
                    const lastMsg = conv.messages[conv.messages.length - 1];
                    const isSelected = conv.leadId === selectedLeadId;
                    const colorClass = AVATAR_COLORS[idx % AVATAR_COLORS.length];
                    return (
                      <button
                        key={conv.leadId}
                        onClick={() => handleOpenConversation(conv.leadId)}
                        className={`flex w-full items-start gap-3 p-3.5 text-left transition cursor-pointer ${
                          isSelected ? "bg-[#E8F1FD]/70" : "hover:bg-slate-50"
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${colorClass}`}
                        >
                          {getInitials(conv.customerName)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-bold text-[#012348]">
                              {conv.customerName}
                            </span>
                            <span className="shrink-0 text-[10px] text-slate-400">
                              {formatTimeAgo(conv.updatedAt)}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-slate-500">
                            {lastMsg?.sender === "ai_bot" ? "Bot: " : ""}
                            {lastMsg?.text}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-slate-400">
                              ZIP {conv.zipCode} • {conv.assignedBuyer}
                            </span>
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                              Bot replied
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* CENTER PANE: ACTIVE CHAT */}
            <div className="flex flex-col bg-slate-50 lg:col-span-5">
              {!activeConversation ? (
                <div className="flex flex-1 flex-col items-center justify-center p-10 text-center text-slate-400">
                  <MessageSquare className="h-10 w-10 mb-2" />
                  <div className="text-sm font-bold text-slate-600">Pick a conversation</div>
                  <div className="text-xs">Choose a lead on the left to view AI &amp; operator messages.</div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
                    <div>
                      <div className="text-sm font-extrabold text-[#012348]">
                        {activeConversation.customerName}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {activeConversation.serviceRequested} • {activeConversation.customerPhone}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteLead(activeConversation.leadId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] font-bold text-red-600 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>

                  <div className="flex-1 space-y-3 overflow-y-auto p-5 max-h-[calc(100vh-300px)]">
                    {activeConversation.messages.map((msg) => {
                      const isOperator = msg.sender === "operator";
                      const isAi = msg.sender === "ai_bot";
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            isOperator ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-2xs ${
                              isOperator
                                ? "bg-[#1F6BCB] text-white"
                                : isAi
                                ? "border border-emerald-200 bg-emerald-50 text-slate-800"
                                : "border border-slate-200 bg-white text-slate-800"
                            }`}
                          >
                            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold opacity-80">
                              {isAi && <Bot className="h-3 w-3 text-emerald-700" />}
                              <span>
                                {isAi
                                  ? "DryBoise AI Auto-Pilot"
                                  : isOperator
                                  ? `Operator (${msg.channel})`
                                  : "Homeowner Inquiry"}
                              </span>
                            </div>
                            <p>{msg.text}</p>
                          </div>
                          <span className="mt-1 text-[10px] text-slate-400">
                            {new Date(msg.sentAt).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <form
                    onSubmit={handleSendReply}
                    className="border-t border-slate-200 bg-white p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setReplyChannel("email")}
                          className={`rounded-full px-3 py-1 font-bold cursor-pointer ${
                            replyChannel === "email"
                              ? "bg-[#012348] text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          Email Reply
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplyChannel("internal_note")}
                          className={`rounded-full px-3 py-1 font-bold cursor-pointer ${
                            replyChannel === "internal_note"
                              ? "bg-amber-500 text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          Internal Note
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleAiDraft}
                        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                      >
                        <Sparkles className="h-3 w-3" />
                        Ask AI Draft
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type message or click Ask AI Draft..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1F6BCB]"
                      />
                      <button
                        type="submit"
                        disabled={sendingReply}
                        className="rounded-xl bg-[#FF6900] px-4 py-2 text-xs font-bold text-white hover:bg-[#e55e00] disabled:opacity-50 cursor-pointer"
                      >
                        Send
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* RIGHT PANE: LEAD DETAILS & ASSIGNMENT */}
            <div className="border-l border-slate-200 bg-white p-5 lg:col-span-3 space-y-4">
              {!activeLead ? (
                <div className="text-xs text-slate-400 text-center py-10">
                  Lead details appear here.
                </div>
              ) : (
                <>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      Lead Inspector
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-[#012348]">
                      {activeLead.customerName}
                    </h3>
                    <div className="text-xs font-mono text-[#1F6BCB]">
                      {activeLead.customerPhone}
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl bg-slate-50 p-3.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">ZIP Code</span>
                      <span className="font-bold">{activeLead.zipCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Urgency</span>
                      <span className="font-bold">{activeLead.urgency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Insurance</span>
                      <span className="font-bold">{activeLead.hasInsurance || "unknown"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Lead Score</span>
                      <span className="font-bold text-[#1F6BCB]">{activeLead.leadScore}/100</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase text-slate-500">
                      Assign / Re-route Contractor
                    </label>
                    <select
                      value={activeLead.assignedBuyerId || ""}
                      onChange={(e) => handleReassignBuyer(activeLead.id, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                    >
                      <option value="" disabled>
                        {activeLead.assignedBuyer}
                      </option>
                      {buyers.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.companyName} (${b.pricePerLeadUsd})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase text-slate-500">
                      Lead Status
                    </label>
                    <select
                      value={activeLead.status}
                      onChange={(e) =>
                        handleStatusChange(activeLead.id, e.target.value as LeadStatus)
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                    >
                      <option value="new">new</option>
                      <option value="dispatched">dispatched</option>
                      <option value="qualified">qualified</option>
                      <option value="disputed">disputed</option>
                    </select>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3 text-[11px] text-slate-600">
                    <div className="font-bold text-emerald-800">TCPA Consent Proof</div>
                    <div className="mt-1">IP: {activeLead.consent?.ipAddress}</div>
                    <div>{new Date(activeLead.consent?.consentedAt || activeLead.createdAt).toLocaleString()}</div>
                  </div>
                </>
              )}
            </div>
          </main>
        )}

        {/* VIEW 3: BUYERS MANAGEMENT */}
        {activeNav === "buyers" && (
          <main className="flex-1 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-extrabold text-[#012348]">
                  Buyers &amp; Contractors
                </h1>
                <p className="text-xs text-slate-500">
                  Manage active Boise contractors, ZIP routing, caps, and per-lead pricing.
                </p>
              </div>
              <button
                onClick={() => setShowAddBuyer((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6900] px-4 py-2 text-xs font-bold text-white hover:bg-[#e55e00] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add New Buyer
              </button>
            </div>

            {showAddBuyer && (
              <form
                onSubmit={handleAddBuyer}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    required
                    placeholder="Company Name (e.g. Boise Drying Pros)"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    placeholder="Contact Person"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Buyer Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                  <input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    placeholder="Target ZIPs (* for all)"
                    value={targetZips}
                    onChange={(e) => setTargetZips(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Price / Lead ($)"
                    value={pricePerLeadUsd}
                    onChange={(e) => setPricePerLeadUsd(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Monthly Cap"
                    value={maxMonthlyLeads}
                    onChange={(e) => setMaxMonthlyLeads(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    placeholder="Webhook URL (Zapier / GHL / CRM - optional)"
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    className="sm:col-span-2 rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Priority (1 = Primary)"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#1F6BCB] px-5 py-2 text-xs font-bold text-white hover:bg-[#1959aa] cursor-pointer"
                >
                  Save Buyer
                </button>
              </form>
            )}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Priority / Company</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">ZIPs</th>
                      <th className="px-4 py-3">Price / Cap</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {buyers.map((buyer) => (
                      <tr key={buyer.id}>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">
                            #{buyer.priority} — {buyer.companyName}
                          </div>
                          <div className="text-[10px] text-slate-400">{buyer.id}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div>{buyer.contactName}</div>
                          <div className="text-slate-500">{buyer.email}</div>
                        </td>
                        <td className="px-4 py-3 font-mono">
                          {buyer.targetZips.join(", ")}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-emerald-700">
                            ${buyer.pricePerLeadUsd}/lead
                          </div>
                          <div className="text-slate-500">
                            {buyer.leadsAssignedThisMonth} / {buyer.maxMonthlyLeads} used
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              buyer.status === "active"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {buyer.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleToggleBuyer(buyer)}
                              title={buyer.status === "active" ? "Pause" : "Activate"}
                              className="text-slate-600 hover:text-[#1F6BCB] cursor-pointer"
                            >
                              {buyer.status === "active" ? (
                                <PauseCircle className="h-4 w-4" />
                              ) : (
                                <PlayCircle className="h-4 w-4" />
                              )}
                            </button>
                            <button
                              onClick={() => handleDeleteBuyer(buyer.id)}
                              title="Delete"
                              className="text-slate-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        )}

        {/* VIEW 4: DISPATCH LOGS */}
        {activeNav === "dispatch" && (
          <main className="flex-1 p-5 space-y-4">
            <div>
              <h1 className="text-xl font-extrabold text-[#012348]">
                Outbound Lead Dispatch Audit Trail
              </h1>
              <p className="text-xs text-slate-500">
                Every email, webhook, and buyer queue notification sent by DryBoise.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              {dispatchLogs.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  No dispatches yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase">
                      <tr>
                        <th className="px-4 py-3">Dispatch ID</th>
                        <th className="px-4 py-3">Lead ID</th>
                        <th className="px-4 py-3">Recipient / Buyer</th>
                        <th className="px-4 py-3">Method</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {dispatchLogs.map((log) => (
                        <tr key={log.id}>
                          <td className="px-4 py-3 font-mono">{log.id}</td>
                          <td className="px-4 py-3 font-mono">{log.leadId}</td>
                          <td className="px-4 py-3 font-semibold">{log.buyerName}</td>
                          <td className="px-4 py-3">{log.method}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                log.deliveryStatus === "failed"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {log.deliveryStatus}
                              {log.responseCode ? ` (${log.responseCode})` : ""}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {new Date(log.dispatchedAt).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        )}
      </div>

      {/* ADD MANUAL LEAD MODAL */}
      {showAddLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleAddManualLead}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#012348]">Add Manual Lead</h2>
              <button
                type="button"
                onClick={() => setShowAddLead(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              required
              placeholder="Customer Full Name"
              value={newLeadName}
              onChange={(e) => setNewLeadName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Phone Number"
              value={newLeadPhone}
              onChange={(e) => setNewLeadPhone(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="ZIP Code (e.g. 83702)"
              value={newLeadZip}
              onChange={(e) => setNewLeadZip(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <select
              value={newLeadService}
              onChange={(e) => setNewLeadService(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
            >
              {siteConfig.services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full rounded-full bg-[#FF6900] py-2.5 text-xs font-bold text-white hover:bg-[#e55e00] cursor-pointer"
            >
              Create &amp; Trigger AI Auto-Pilot
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
