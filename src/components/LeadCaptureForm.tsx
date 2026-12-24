"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface LeadCaptureFormProps {
  defaultService?: string;
  compact?: boolean;
}

export function LeadCaptureForm({ defaultService, compact = false }: LeadCaptureFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [serviceRequested, setServiceRequested] = useState(
    defaultService || siteConfig.services[0]?.title || siteConfig.niche.primaryService
  );
  const [urgency, setUrgency] = useState<"emergency_now" | "today" | "quote_only">("emergency_now");
  const [hasInsurance, setHasInsurance] = useState("yes");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
    leadId?: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          zipCode,
          serviceRequested,
          urgency,
          hasInsurance,
          notes,
          website,
          consentAccepted,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        leadId?: string;
      };

      if (data.ok) {
        setResult({
          ok: true,
          message: data.message || "Dispatch request confirmed!",
          leadId: data.leadId,
        });
        setCustomerName("");
        setCustomerPhone("");
        setZipCode("");
        setNotes("");
      } else {
        setResult({
          ok: false,
          message: data.error || "Please check your details and try again.",
        });
      }
    } catch {
      setResult({
        ok: false,
        message: "Network error. Please call our 24/7 dispatch line directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (result?.ok) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-slate-900 shadow-lg">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-600" />
          <div>
            <h3 className="text-lg font-bold text-emerald-950">
              Request Matched ({result.leadId})
            </h3>
            <p className="mt-1 text-sm text-emerald-800">{result.message}</p>
            <p className="mt-3 text-xs font-medium text-emerald-700">
              A vetted specialist serving your ZIP code will reach out to you directly.
            </p>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="mt-4 text-xs font-semibold text-emerald-900 underline cursor-pointer"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200/80 bg-white p-6 text-slate-900 shadow-xl"
    >
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FD] px-3 py-1 text-xs font-bold text-[#1F6BCB]">
          Free Local Matching • {siteConfig.location.city}, {siteConfig.location.state}
        </span>
        <h3 className="mt-2.5 text-xl font-extrabold text-[#012348]">
          Get Matched With a Local Specialist
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Share your issue below—a vetted contractor in your ZIP code will contact you directly.
        </p>
      </div>

      {result && !result.ok && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{result.message}</span>
        </div>
      )}

      <div className="space-y-3">
        <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="John Miller"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="(918) 555-0123"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              ZIP Code *
            </label>
            <input
              type="text"
              required
              placeholder="83702"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Urgency
            </label>
            <select
              value={urgency}
              onChange={(e) =>
                setUrgency(e.target.value as "emergency_now" | "today" | "quote_only")
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="emergency_now">Emergency (Active Water)</option>
              <option value="today">Need Help Today</option>
              <option value="quote_only">Inspection / Quote</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Service Needed
            </label>
            <select
              value={serviceRequested}
              onChange={(e) => setServiceRequested(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              {siteConfig.services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {siteConfig.niche.insuranceSupported && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Homeowners Insurance?
              </label>
              <select
                value={hasInsurance}
                onChange={(e) => setHasInsurance(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="yes">Yes — Insured</option>
                <option value="no">No — Out of Pocket</option>
                <option value="unsure">Not Sure Yet</option>
              </select>
            </div>
          )}
        </div>

        {!compact && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Brief Description (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g., Water heater leaked in garage, spreading to hallway..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        )}

        {/* Invisible Honeypot against automated spam bots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <label className="flex items-start gap-2 pt-1 text-[11px] leading-snug text-slate-500">
          <input
            type="checkbox"
            required
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-blue-600"
          />
          <span>{siteConfig.tcpaConsentText}</span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6900] px-5 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#e55e00] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Matching Local Contractor...
            </>
          ) : (
            "Request Free Estimate →"
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>No-obligation estimate • Direct insurance billing available</span>
        </div>
      </div>
    </form>
  );
}
