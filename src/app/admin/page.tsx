"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  FileText,
  ShieldCheck,
  ArrowLeft,
  Users,
  Send,
  Plus,
  PauseCircle,
  PlayCircle,
  Trash2,
  Lock,
  LogOut,
} from "lucide-react";
import type { LeadRecord, LeadStatus } from "@/lib/leads-store";
import type { BuyerRecord, DispatchLogRecord } from "@/lib/buyers-store";
import { siteConfig } from "@/config/site.config";

type AdminTab = "leads" | "buyers" | "dispatch";

export default function AdminLeadsPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("leads");
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [buyers, setBuyers] = useState<BuyerRecord[]>([]);
  const [dispatchLogs, setDispatchLogs] = useState<DispatchLogRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAddBuyer, setShowAddBuyer] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [targetZips, setTargetZips] = useState("*");
  const [pricePerLeadUsd, setPricePerLeadUsd] = useState("125");
  const [maxMonthlyLeads, setMaxMonthlyLeads] = useState("30");
  const [priority, setPriority] = useState("1");

  async function fetchAll() {
    setLoading(true);
    try {
      const [leadsRes, buyersRes] = await Promise.all([
        fetch("/api/leads/"),
        fetch("/api/buyers/"),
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
      if (leadsData.ok && leadsData.leads) setLeads(leadsData.leads);
      if (buyersData.ok && buyersData.buyers) setBuyers(buyersData.buyers);
      if (buyersData.ok && buyersData.dispatchLogs) setDispatchLogs(buyersData.dispatchLogs);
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
              Authorized personnel only. Sign in to manage leads &amp; buyers.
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

  const totalValue = leads
    .filter((l) => l.status !== "disputed")
    .reduce((sum, l) => sum + (l.estimatedValueUsd || 0), 0);
  const activeBuyersCount = buyers.filter((b) => b.status === "active").length;
  const dispatchedCount = leads.filter(
    (l) => l.status === "dispatched" || l.status === "qualified"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F6BCB] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Live Asset ({siteConfig.brand.domain})
            </Link>
            <h1 className="mt-1 text-xl font-extrabold text-[#012348]">
              {siteConfig.brand.name} — Operator &amp; Buyers Hub
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">Total Leads</div>
            <div className="mt-1 text-2xl font-extrabold">{leads.length}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">Assigned / Qualified</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-600">
              {dispatchedCount}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">Active Buyers</div>
            <div className="mt-1 text-2xl font-extrabold text-[#012348]">
              {activeBuyersCount}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">Pipeline Revenue</div>
            <div className="mt-1 text-2xl font-extrabold text-[#1F6BCB]">${totalValue}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab("leads")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer ${
              activeTab === "leads"
                ? "bg-[#1F6BCB] text-white"
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Leads ({leads.length})
          </button>
          <button
            onClick={() => setActiveTab("buyers")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer ${
              activeTab === "buyers"
                ? "bg-[#1F6BCB] text-white"
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Buyers Management ({buyers.length})
          </button>
          <button
            onClick={() => setActiveTab("dispatch")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold cursor-pointer ${
              activeTab === "dispatch"
                ? "bg-[#1F6BCB] text-white"
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Send className="h-3.5 w-3.5" />
            Dispatch Logs ({dispatchLogs.length})
          </button>
        </div>

        {activeTab === "leads" && (
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <h2 className="text-sm font-bold text-slate-800">
                Captured Leads &amp; Auto-Assignment
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                TCPA Consent Logged
              </span>
            </div>

            {leads.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No leads yet. Submit the form on{" "}
                <Link href="/" className="font-semibold text-[#1F6BCB] underline">
                  the homepage
                </Link>{" "}
                to test auto-matching and forwarding.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Lead</th>
                      <th className="px-4 py-3">Service / ZIP</th>
                      <th className="px-4 py-3">Score</th>
                      <th className="px-4 py-3">Assigned Buyer</th>
                      <th className="px-4 py-3">Consent</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{lead.customerName}</div>
                          <div className="font-mono text-slate-600">{lead.customerPhone}</div>
                          <div className="text-[10px] text-slate-400">{lead.id}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-800">
                            {lead.serviceRequested}
                          </div>
                          <div className="text-slate-500">ZIP: {lead.zipCode}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-md bg-[#E8F1FD] px-2 py-0.5 font-bold text-[#1F6BCB]">
                            {lead.leadScore}/100
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-800">
                            {lead.assignedBuyer} (${lead.estimatedValueUsd})
                          </div>
                          <select
                            defaultValue=""
                            onChange={(e) => handleReassignBuyer(lead.id, e.target.value)}
                            className="mt-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px]"
                          >
                            <option value="" disabled>
                              Re-assign &amp; Forward...
                            </option>
                            {buyers.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.companyName} (${b.pricePerLeadUsd})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-[11px] text-slate-500">
                          <div>IP: {lead.consent?.ipAddress}</div>
                          <div>
                            {new Date(
                              lead.consent?.consentedAt || lead.createdAt
                            ).toLocaleString()}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold"
                          >
                            <option value="new">new</option>
                            <option value="dispatched">dispatched</option>
                            <option value="qualified">qualified</option>
                            <option value="disputed">disputed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "buyers" && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800">
                Contractors &amp; Lead Buyers
              </h2>
              <button
                onClick={() => setShowAddBuyer((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6900] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e55e00] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add New Buyer
              </button>
            </div>

            {showAddBuyer && (
              <form
                onSubmit={handleAddBuyer}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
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
                  className="rounded-lg bg-[#1F6BCB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1959aa] cursor-pointer"
                >
                  Save Buyer
                </button>
              </form>
            )}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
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
          </div>
        )}

        {activeTab === "dispatch" && (
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 px-5 py-3.5">
              <h2 className="text-sm font-bold text-slate-800">
                Outbound Lead Dispatch Audit Trail
              </h2>
            </div>
            {dispatchLogs.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No dispatches yet. Submit a lead to see automatic buyer routing logs.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Dispatch ID</th>
                      <th className="px-4 py-3">Lead ID</th>
                      <th className="px-4 py-3">Buyer</th>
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
        )}
      </main>
    </div>
  );
}
