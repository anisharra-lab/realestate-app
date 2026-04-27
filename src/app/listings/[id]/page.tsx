"use client"; // client component so we can read localStorage for custom listings

import { useParams, notFound } from "next/navigation";
import { properties as seedProperties } from "@/data/properties";
import type { Property } from "@/data/properties";
import Navbar from "@/components/Navbar";
import AgreementPanel from "@/components/AgreementPanel";
import { useEffect, useState } from "react";

export default function PropertyDetailPage() {
  // useParams() is the client-component way to read URL params
  const params = useParams();
  const id = params.id as string;

  const [property, setProperty] = useState<Property | null | undefined>(undefined);
  // undefined = still loading, null = not found

  useEffect(() => {
    // First check the seed data
    const fromSeed = seedProperties.find((p) => p.id === id);
    if (fromSeed) {
      setProperty(fromSeed);
      return;
    }
    // Then check agent-created listings in localStorage
    const raw = localStorage.getItem("eg_custom_listings");
    const custom: Property[] = raw ? JSON.parse(raw) : [];
    const fromCustom = custom.find((p) => p.id === id);
    setProperty(fromCustom ?? null);
  }, [id]);

  // Still checking localStorage
  if (property === undefined) return null;

  // Property not found → show 404
  if (property === null) notFound();

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-10">
        {/* Back link */}
        <a href="/listings" className="text-sm text-zinc-500 hover:text-zinc-800">
          ← Back to listings
        </a>

        {/* Large photo */}
        <img
          src={property.imageUrl}
          alt={property.title}
          className="mt-4 w-full h-72 object-cover rounded-2xl sm:h-96"
        />

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {/* ── Left column: details ─────────────────────────────────────── */}
          <div className="sm:col-span-2">
            <span className="text-xs font-medium bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full">
              {property.type}
            </span>

            <h1 className="mt-3 text-3xl font-bold leading-tight">
              {property.title}
            </h1>
            <p className="mt-1 text-zinc-500">
              {property.city}, {property.state}
            </p>

            {/* Stats */}
            <div className="mt-6 flex gap-6 text-sm text-zinc-700 border-y border-zinc-100 py-4">
              <div>
                <p className="text-2xl font-bold text-zinc-900">{property.beds}</p>
                <p className="text-zinc-500">Bedrooms</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-900">{property.baths}</p>
                <p className="text-zinc-500">Bathrooms</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-900">
                  {property.sqft.toLocaleString()}
                </p>
                <p className="text-zinc-500">Sq ft</p>
              </div>
            </div>

            {/* Description */}
            <h2 className="mt-6 text-lg font-semibold">About this property</h2>
            <p className="mt-2 text-zinc-600 leading-relaxed">{property.description}</p>

            {/* Agreement panel — upload + view PDF */}
            <AgreementPanel propertyId={property.id} />
          </div>

          {/* ── Right column: price + CTA ────────────────────────────────── */}
          <div className="rounded-2xl border border-zinc-200 p-6 h-fit">
            <p className="text-3xl font-bold">
              ${property.price.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-zinc-500">Listed price</p>

            <button className="mt-6 w-full rounded-xl bg-zinc-900 py-3 text-sm font-medium text-white hover:bg-zinc-700 transition-colors">
              Contact Agent
            </button>

            <button className="mt-3 w-full rounded-xl border border-zinc-300 py-3 text-sm font-medium hover:bg-zinc-50 transition-colors">
              Analyze Agreement (AI)
            </button>

            <p className="mt-4 text-center text-xs text-zinc-400">
              Upload the agreement below, then analyze it.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
