"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface CallNowButtonProps {
  label?: string;
  serviceRequested?: string;
  className?: string;
}

export function CallNowButton({
  label,
  serviceRequested,
  className = "",
}: CallNowButtonProps) {
  function handleClick() {
    fetch("/api/calls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pageUrl: typeof window !== "undefined" ? window.location.href : "",
        serviceRequested: serviceRequested || siteConfig.niche.primaryService,
      }),
      keepalive: true,
    }).catch(() => {
      // Non-blocking call telemetry
    });
  }

  return (
    <a
      href={`tel:${siteConfig.brand.phoneE164}`}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-blue-800 ${className}`}
    >
      <PhoneCall className="h-5 w-5 shrink-0" />
      <span>{label || `Call Now: ${siteConfig.brand.phoneDisplay}`}</span>
    </a>
  );
}
