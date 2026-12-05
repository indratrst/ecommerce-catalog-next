"use client";

import { ApiError, orderApi } from "@/lib/api";
import { TrackOrderPayloadSchema } from "@/types";
import type { OrderTracking } from "@/types";
import { Loader2, Mail, Search, Truck } from "lucide-react";
import { useState } from "react";
import { TrackingResult } from "@/components/tracking/TrackingResult";

interface TrackOrderClientProps {
  initialExternalId?: string;
  initialEmail?: string;
}

export default function TrackOrderClient({
  initialExternalId = "",
  initialEmail = "",
}: TrackOrderClientProps) {
  const [externalId, setExternalId] = useState(initialExternalId);
  const [email, setEmail] = useState(initialEmail);
  const [result, setResult] = useState<OrderTracking | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);

    const parsed = TrackOrderPayloadSchema.safeParse({ externalId, email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setLoading(true);
    try {
      const tracking = await orderApi.track(parsed.data);
      setExternalId(parsed.data.externalId);
      setEmail(parsed.data.email);
      setResult(tracking);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 404) {
        setError(
          "We couldn't find an order matching that invoice and email. Please check both values and try again.",
        );
      } else if (err instanceof ApiError && err.status === 400) {
        setError("Invoice and email are required. Please check both fields.");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong while looking up your order. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section
        className="border-b py-14 sm:py-20"
        style={{
          background: "var(--surface)",
          borderColor: "var(--surface-border)",
        }}
      >
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full border"
              style={{
                background: "var(--background)",
                borderColor: "var(--surface-border)",
              }}
            >
              <Truck className="h-5 w-5" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--muted)" }}>
              Order tracking
            </p>
          </div>
          <h1 className="mt-6 text-4xl font-black uppercase tracking-tighter sm:text-5xl">
            Track Your Order
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--muted)" }}>
            Enter the invoice number from your order confirmation and the email address used at checkout.
            You do not need an account to view your order status or tracking number.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="grid gap-5 border p-5 sm:p-6 md:grid-cols-[1fr_1fr_auto] md:items-end"
          style={{
            background: "var(--background)",
            borderColor: "var(--surface-border)",
          }}
          noValidate
        >
          <div className="space-y-2">
            <label htmlFor="externalId" className="block text-xs font-bold uppercase tracking-widest">
              Invoice / Order Number
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: "var(--muted)" }}
              />
              <input
                id="externalId"
                name="externalId"
                type="text"
                value={externalId}
                onChange={(event) => setExternalId(event.target.value)}
                placeholder="INV-20261205-..."
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(error) && !externalId.trim()}
                className="w-full border p-3 pl-10 text-sm outline-none focus:ring-1"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: "var(--muted)" }}
              />
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(error) && !email.trim()}
                className="w-full border p-3 pl-10 text-sm outline-none focus:ring-1"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-[46px] items-center justify-center gap-2 px-6 text-sm font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ background: "var(--foreground)", color: "var(--background)" }}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {loading ? "Searching" : "Track Order"}
          </button>
        </form>

        {error && (
          <div
            role="alert"
            className="mt-5 border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8" aria-live="polite">
            <TrackingResult result={result} />
          </div>
        )}

        {!result && !loading && !error && (
          <div
            className="mt-8 border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--surface-border)",
            }}
          >
            <h2 className="text-sm font-bold uppercase tracking-widest">How it works</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                "Find your invoice number in the order confirmation.",
                "Use the same email address you entered at checkout.",
                "View your payment status, progress, and tracking number.",
              ].map((step, index) => (
                <div key={step} className="flex gap-3">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                    style={{ borderColor: "var(--surface-border)" }}
                  >
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
