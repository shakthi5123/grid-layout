"use client";

import { useSiteData } from "@/context/SiteDataContext";
import { useAdmin } from "@/context/AdminContext";
import AmenitiesCard from "./AmenitiesCard.js";
import AdminAmenitiesEditor from "./AdminAmenitiesEditor.js";
import { amenityIcons } from "./amenities/iconMap.js";

export default function Amenities() {
  const { data } = useSiteData();
  const isAdmin = useAdmin();

  const items = Array.isArray(data?.amenities)
    ? data.amenities.filter((a) => a.enabled)
    : [];

  return (
    <section className="max-w-[735px] mx-auto px-1">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-center flex-1">
          Amenities
        </h2>
        {isAdmin && <AdminAmenitiesEditor />}
      </div>

      {/* GRID */}
      {items.length === 0 ? (
        <div className="p-6 text-gray-500 text-center">
          No amenities available
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item, index) => (
            <AmenitiesCard
              key={item.id || index}
              icon={amenityIcons[item.type]}
              title={item.title || item.type}
              description={item.description}
              location={item.location}
            />
          ))}
        </div>
      )}
    </section>
  );
}