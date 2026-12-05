import type { Metadata } from "next";
import TrackOrderClient from "./TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Your Order | Ecommerce",
  description:
    "Track your order status and courier tracking number using your invoice number and email address.",
  robots: {
    index: false,
    follow: false,
  },
};

type TrackPageProps = {
  searchParams: Promise<{
    externalId?: string | string[];
    orderNumber?: string | string[];
    email?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const params = await searchParams;
  const externalId =
    firstValue(params.externalId) ?? firstValue(params.orderNumber) ?? "";

  return (
    <TrackOrderClient
      initialExternalId={externalId}
      initialEmail={firstValue(params.email) ?? ""}
    />
  );
}
