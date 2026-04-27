import Link from "next/link";
import type { Property } from "@/data/properties";

// Formats a number like 485000 → "$485,000"
function formatPrice(price: number) {
  return "$" + price.toLocaleString();
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/listings/${property.id}`} className="block group">
      <div className="rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow">
        {/* Property photo */}
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="p-4">
          {/* Type badge — e.g. "House" or "Condo" */}
          <span className="text-xs font-medium bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full">
            {property.type}
          </span>

          {/* Price */}
          <p className="mt-2 text-xl font-bold text-zinc-900">
            {formatPrice(property.price)}
          </p>

          {/* Title */}
          <h3 className="mt-1 text-sm font-semibold text-zinc-800 leading-snug">
            {property.title}
          </h3>

          {/* Location */}
          <p className="mt-1 text-xs text-zinc-500">
            {property.city}, {property.state}
          </p>

          {/* Key stats */}
          <div className="mt-3 flex gap-3 text-xs text-zinc-600 border-t border-zinc-100 pt-3">
            <span>{property.beds} beds</span>
            <span>·</span>
            <span>{property.baths} baths</span>
            <span>·</span>
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
