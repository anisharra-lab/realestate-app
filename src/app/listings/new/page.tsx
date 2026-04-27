"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import type { Property } from "@/data/properties";

const PROPERTY_TYPES: Property["type"][] = [
  "House",
  "Apartment",
  "Condo",
  "Townhouse",
];

export default function NewListingPage() {
  const { user } = useAuth();
  const router = useRouter();

  // Redirect buyers and non-logged-in visitors away from this page
  useEffect(() => {
    if (user === null) {
      router.push("/login");
    } else if (user.role === "buyer") {
      router.push("/listings");
    }
  }, [user, router]);

  // Form fields — one state variable per field
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [beds, setBeds] = useState("");
  const [baths, setBaths] = useState("");
  const [sqft, setSqft] = useState("");
  const [type, setType] = useState<Property["type"]>("House");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState(""); // optional — we generate a placeholder if blank
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Basic validation
    if (!title || !price || !city || !state || !beds || !baths || !sqft || !description) {
      setError("Please fill in all fields.");
      return;
    }
    if (isNaN(Number(price)) || Number(price) <= 0) {
      setError("Price must be a positive number.");
      return;
    }

    // Build the new property object
    const id = Date.now().toString();
    const newProperty: Property = {
      id,
      title,
      price: Number(price),
      city,
      state,
      beds: Number(beds),
      baths: Number(baths),
      sqft: Number(sqft),
      type,
      description,
      // Use the pasted URL or fall back to a unique placeholder photo
      imageUrl: imageUrl.trim() || `https://picsum.photos/seed/${id}/800/500`,
    };

    // Load existing custom listings, add the new one, save back
    const existing: Property[] = JSON.parse(
      localStorage.getItem("eg_custom_listings") || "[]"
    );
    localStorage.setItem(
      "eg_custom_listings",
      JSON.stringify([...existing, newProperty])
    );

    // Go to the new listing's detail page
    router.push(`/listings/${id}`);
  }

  // Don't render the form until we know the user's role (avoids flash)
  if (!user || user.role === "buyer") {
    return null;
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-3xl font-bold">Create a new listing</h1>
        <p className="mt-1 text-zinc-500">Fill in the property details below.</p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          {/* Title */}
          <Field label="Listing title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunny 3-bed house in Bangalore"
              className={inputClass}
            />
          </Field>

          {/* Price */}
          <Field label="Price (USD)">
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 450000"
              className={inputClass}
            />
          </Field>

          {/* City + State side by side */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="City">
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Austin"
                className={inputClass}
              />
            </Field>
            <Field label="State / Region">
              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="TX"
                className={inputClass}
              />
            </Field>
          </div>

          {/* Beds / Baths / Sqft side by side */}
          <div className="grid grid-cols-3 gap-4">
            <Field label="Bedrooms">
              <input
                type="number"
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                placeholder="3"
                className={inputClass}
              />
            </Field>
            <Field label="Bathrooms">
              <input
                type="number"
                value={baths}
                onChange={(e) => setBaths(e.target.value)}
                placeholder="2"
                className={inputClass}
              />
            </Field>
            <Field label="Sq ft">
              <input
                type="number"
                value={sqft}
                onChange={(e) => setSqft(e.target.value)}
                placeholder="1800"
                className={inputClass}
              />
            </Field>
          </div>

          {/* Property type */}
          <Field label="Property type">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Property["type"])}
              className={inputClass + " bg-white"}
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          {/* Description */}
          <Field label="Description">
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the property — highlights, location, condition…"
              className={inputClass + " resize-none"}
            />
          </Field>

          {/* Optional image URL */}
          <Field label="Photo URL (optional)">
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://… — leave blank for a placeholder"
              className={inputClass}
            />
          </Field>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors"
            >
              Publish listing
            </button>
            <button
              type="button"
              onClick={() => router.push("/listings")}
              className="rounded-xl border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

// Small helper so every field looks the same without repeating className
const inputClass =
  "w-full rounded-xl border border-zinc-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-700 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
