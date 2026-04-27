"use client";

import { useState, useEffect } from "react";
import { properties as seedProperties } from "@/data/properties";
import type { Property } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";

const TYPES = ["All", "House", "Apartment", "Condo", "Townhouse"] as const;

export default function ListingsPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  // Custom listings created by agents — loaded from localStorage
  const [customListings, setCustomListings] = useState<Property[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("eg_custom_listings");
    if (raw) setCustomListings(JSON.parse(raw) as Property[]);
  }, []);

  // Merge seed data with agent-created listings
  const allProperties = [...seedProperties, ...customListings];

  const visibleProperties = allProperties.filter((p) => {
    const matchesSearch =
      p.city.toLowerCase().includes(searchText.toLowerCase()) ||
      p.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = selectedType === "All" || p.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-bold">Browse Properties</h1>
        <p className="mt-1 text-zinc-500">
          {visibleProperties.length} listing
          {visibleProperties.length !== 1 ? "s" : ""} found
        </p>

        {/* Search + filter */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Search by city or title…"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="flex-1 rounded-xl border border-zinc-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="rounded-xl border border-zinc-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 bg-white"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All types" : t}
              </option>
            ))}
          </select>
        </div>

        {/* Grid */}
        {visibleProperties.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <p className="mt-16 text-center text-zinc-400">
            No properties match your search.
          </p>
        )}
      </main>
    </div>
  );
}
