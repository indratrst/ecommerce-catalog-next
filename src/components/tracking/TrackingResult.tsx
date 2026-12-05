"use client";

import {
  Check,
  CheckCircle,
  CircleX,
  Clock3,
  Copy,
  MapPin,
  Truck,
} from "lucide-react";
import { useState } from "react";
import type { OrderTracking } from "@/types";

interface TrackingResultProps {
  result: OrderTracking;
}

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatDateTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateTimeFormatter.format(date);
}

function formatEnum(value: string) {
  return value.replaceAll("_", " ");
}

function isFailedPayment(paymentStatus: OrderTracking["paymentStatus"]) {
  return ["EXPIRED", "CANCEL", "DENY", "FAILED"].includes(paymentStatus);
}

function statusHeadline(result: OrderTracking) {
  if (isFailedPayment(result.paymentStatus)) {
    if (result.paymentStatus === "EXPIRED") return "Payment expired";
    if (result.paymentStatus === "CANCEL") return "Payment cancelled";
    return "Payment unsuccessful";
  }

  if (result.paymentStatus === "PENDING") return "Awaiting payment";

  switch (result.fulfillmentStatus) {
    case "READY_TO_PICKUP":
      return "Ready for store pickup";
    case "SHIPPED":
      return "Your order is on the way";
    case "DELIVERED":
      return "Order delivered";
    case "PICKED_UP":
      return "Order picked up";
    case "PROCESSING":
      return "Order in progress";
    case "NOT_APPLICABLE":
    default:
      return result.paymentStatus === "SETTLEMENT"
        ? "Payment confirmed"
        : result.statusLabel;
  }
}

function statusDescription(result: OrderTracking) {
  if (isFailedPayment(result.paymentStatus)) {
    return "This payment did not complete. Please contact support if you need help placing a new order.";
  }
  if (result.paymentStatus === "PENDING") {
    return "We are waiting for your payment confirmation.";
  }
  if (result.shippingMethod === "PICKUP_STORE") {
    if (result.fulfillmentStatus === "READY_TO_PICKUP") {
      return "Your order is ready. Bring your invoice number when you collect it.";
    }
    if (result.fulfillmentStatus === "PICKED_UP") {
      return "This order has been collected from the store.";
    }
    return "We are preparing your order for store pickup.";
  }
  if (result.fulfillmentStatus === "SHIPPED") {
    return "Your parcel has been handed to the courier.";
  }
  if (result.fulfillmentStatus === "DELIVERED") {
    return "Your order has been delivered.";
  }
  return "We are preparing your order for shipment.";
}

function StatusIcon({ result }: { result: OrderTracking }) {
  if (isFailedPayment(result.paymentStatus)) return <CircleX className="h-7 w-7" />;
  if (result.paymentStatus === "PENDING") return <Clock3 className="h-7 w-7" />;
  if (result.shippingMethod === "PICKUP_STORE") return <MapPin className="h-7 w-7" />;
  if (result.fulfillmentStatus === "DELIVERED") return <CheckCircle className="h-7 w-7" />;
  return <Truck className="h-7 w-7" />;
}

function activeStep(result: OrderTracking, totalSteps: number) {
  if (result.paymentStatus === "PENDING") return 0;

  if (result.shippingMethod === "PICKUP_STORE") {
    if (result.fulfillmentStatus === "PICKED_UP") return totalSteps - 1;
    if (result.fulfillmentStatus === "READY_TO_PICKUP") return 2;
    return 1;
  }

  if (result.fulfillmentStatus === "DELIVERED") return totalSteps - 1;
  if (result.fulfillmentStatus === "SHIPPED") return 2;
  return 1;
}

export function TrackingResult({ result }: TrackingResultProps) {
  const [copied, setCopied] = useState(false);
  const failed = isFailedPayment(result.paymentStatus);
  const isPickup = result.shippingMethod === "PICKUP_STORE";
  const paymentDescription =
    result.paymentStatus === "PENDING" ? "Waiting for payment confirmation" : "Payment confirmed";
  const steps = isPickup
    ? [
        { label: "Payment", description: paymentDescription },
        { label: "Processing", description: "Order is being prepared" },
        { label: "Ready for pickup", description: "Waiting for you at the store" },
        { label: "Picked up", description: "Order collected" },
      ]
    : [
        { label: "Payment", description: paymentDescription },
        { label: "Processing", description: "Order is being prepared" },
        { label: "Shipped", description: "Parcel handed to the courier" },
        { label: "Delivered", description: "Order received" },
      ];
  const currentStep = activeStep(result, steps.length);
  const isFinalStep = currentStep === steps.length - 1;

  async function copyTrackingNumber() {
    if (!result.trackingNumber) return;
    try {
      await navigator.clipboard.writeText(result.trackingNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-6">
      <section
        className={`border p-6 sm:p-8 ${
          failed
            ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            : ""
        }`}
        style={
          failed
            ? undefined
            : {
                background: "var(--surface)",
                borderColor: "var(--surface-border)",
              }
        }
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border"
              style={
                failed
                  ? undefined
                  : {
                      background: "var(--background)",
                      borderColor: "var(--surface-border)",
                    }
              }
            >
              <StatusIcon result={result} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] opacity-60">
                {result.externalId}
              </p>
              <h2 className="mt-2 text-2xl font-black uppercase tracking-tighter sm:text-3xl">
                {statusHeadline(result)}
              </h2>
              <p className="mt-2 max-w-xl text-sm opacity-70">
                {statusDescription(result)}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <span className="border px-3 py-1 text-[10px] font-bold uppercase tracking-widest opacity-70">
              {formatEnum(result.paymentStatus)}
            </span>
            <span className="border px-3 py-1 text-[10px] font-bold uppercase tracking-widest opacity-70">
              {formatEnum(result.fulfillmentStatus)}
            </span>
          </div>
        </div>
      </section>

      {!failed && (
        <section
          className="border p-6"
          style={{
            background: "var(--background)",
            borderColor: "var(--surface-border)",
          }}
        >
          <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
            Progress
          </h3>
          <ol>
            {steps.map((step, index) => {
              const done = index < currentStep || (isFinalStep && index === currentStep);
              const current = index === currentStep && !isFinalStep;
              const last = index === steps.length - 1;
              return (
                <li key={step.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                      style={{
                        background: done || current ? "var(--foreground)" : "var(--background)",
                        borderColor: done || current ? "var(--foreground)" : "var(--surface-border)",
                        color: done || current ? "var(--background)" : "var(--muted)",
                      }}
                    >
                      {done ? <Check className="h-4 w-4" /> : index + 1}
                    </span>
                    {!last && (
                      <span
                        className="my-2 w-px flex-1"
                        style={{
                          background: done ? "var(--foreground)" : "var(--surface-border)",
                          minHeight: "1.5rem",
                        }}
                      />
                    )}
                  </div>
                  <div className={last ? "pb-0" : "pb-6"}>
                    <p
                      className={`text-sm ${current ? "font-black uppercase tracking-wide" : "font-semibold"}`}
                      style={{ color: current || done ? "var(--foreground)" : "var(--muted)" }}
                    >
                      {step.label}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section
          className="border p-6"
          style={{
            background: "var(--background)",
            borderColor: "var(--surface-border)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
            {isPickup ? "Pickup details" : "Tracking number"}
          </h3>

          {isPickup ? (
            <div className="mt-4 flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--muted)" }} />
              <div>
                <p className="text-sm font-semibold">Store pickup</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  {result.shippingAddress || "Store address is not available."}
                </p>
              </div>
            </div>
          ) : result.trackingNumber ? (
            <div className="mt-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="break-all font-mono text-xl font-bold tracking-wide">
                  {result.trackingNumber}
                </p>
                <button
                  type="button"
                  onClick={copyTrackingNumber}
                  className="inline-flex items-center justify-center gap-2 border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors hover:opacity-70"
                  style={{ borderColor: "var(--surface-border)" }}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {result.shippingCourier && (
                <p className="mt-3 text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                  Courier: {result.shippingCourier}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-4 flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--muted)" }} />
              <div>
                <p className="text-sm font-semibold">Tracking number not available yet</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  The courier tracking number will appear here once the order is shipped.
                </p>
              </div>
            </div>
          )}
        </section>

        <section
          className="border p-6"
          style={{
            background: "var(--background)",
            borderColor: "var(--surface-border)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
            Order details
          </h3>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt style={{ color: "var(--muted)" }}>Customer</dt>
              <dd className="text-right font-semibold">{result.customerName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt style={{ color: "var(--muted)" }}>Method</dt>
              <dd className="text-right font-semibold">
                {isPickup ? "Store pickup" : "Home delivery"}
              </dd>
            </div>
            {!isPickup && result.shippingAddress && (
              <div className="flex justify-between gap-4">
                <dt style={{ color: "var(--muted)" }}>Address</dt>
                <dd className="max-w-[65%] text-right font-semibold">{result.shippingAddress}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt style={{ color: "var(--muted)" }}>Last updated</dt>
              <dd className="text-right font-semibold">{formatDateTime(result.updatedAt)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t pt-3" style={{ borderColor: "var(--surface-border)" }}>
              <dt className="font-bold uppercase tracking-widest">Total</dt>
              <dd className="text-lg font-black">{currencyFormatter.format(result.totalAmount)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section
        className="border p-6"
        style={{
          background: "var(--background)",
          borderColor: "var(--surface-border)",
        }}
      >
        <h3 className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
          Items
        </h3>
        <div className="mt-4">
          {result.items.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex justify-between gap-4 border-b py-4 first:pt-0 last:border-b-0 last:pb-0"
              style={{ borderColor: "var(--surface-border)" }}
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                  {[item.size, item.color].filter(Boolean).join(" / ") || "Standard"}
                  {" · "}Qty {item.quantity}
                </p>
              </div>
              <p className="shrink-0 font-semibold">
                {currencyFormatter.format(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
