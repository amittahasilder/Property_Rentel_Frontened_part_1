import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ArrowLeft,
  Search,
  Star,
  MapPin,
  BedDouble,
  Bath,
  ArrowUpRight,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";

import properties from "../../data/properties";

function Saved() {
  const [savedIds, setSavedIds] = useState([]);

  // ==========================================
  // LOAD SAVED PROPERTIES
  // ==========================================

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rentoraFavorites");

      setSavedIds(saved ? JSON.parse(saved) : []);
    } catch (error) {
      console.error("Failed to load saved properties:", error);
      setSavedIds([]);
    }
  }, []);

  // ==========================================
  // SAVED PROPERTY DATA
  // ==========================================

  const savedProperties = properties.filter((property) =>
    savedIds.includes(property.id)
  );

  // ==========================================
  // REMOVE FAVORITE
  // ==========================================

  const removeFavorite = (id) => {
    const updated = savedIds.filter(
      (item) => item !== id
    );

    setSavedIds(updated);

    localStorage.setItem(
      "rentoraFavorites",
      JSON.stringify(updated)
    );
  };

  return (
    <main className="min-h-screen bg-[#070506] px-5 pb-20 pt-32 text-white md:px-8">

      <div className="mx-auto max-w-6xl">

        {/* BACK */}

        <Link
          to="/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-white"
        >
          <ArrowLeft size={16} />

          Back to profile
        </Link>

        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A72A47]/20 bg-[#A72A47]/10">
            <Heart
              size={22}
              className="text-[#D98A9E]"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">

            <div>
              <h1 className="text-3xl font-semibold md:text-4xl">
                Saved Properties
              </h1>

              <p className="mt-2 text-sm text-white/35">
                Your favorite homes and apartments.
              </p>
            </div>

            {savedProperties.length > 0 && (
              <span className="text-xs text-white/30">
                {savedProperties.length} saved{" "}
                {savedProperties.length === 1
                  ? "property"
                  : "properties"}
              </span>
            )}

          </div>
        </motion.div>

        {/* ==========================================
            EMPTY STATE
        ========================================== */}

        {savedProperties.length === 0 ? (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-10 flex min-h-[400px] flex-col items-center justify-center rounded-[30px] border border-white/[0.08] bg-white/[0.035] px-6 text-center backdrop-blur-2xl"
          >

            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#A72A47]/20 bg-[#A72A47]/10">
              <Heart
                size={32}
                className="text-[#C34A68]"
              />
            </div>

            <h2 className="mt-6 text-xl font-semibold">
              No saved properties yet
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-white/35">
              When you find a property you love, save it
              here and come back to it anytime.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] px-6 py-3.5 text-sm font-semibold shadow-lg shadow-[#7C1730]/20 transition hover:-translate-y-0.5"
            >
              <Search size={16} />

              Explore properties
            </Link>

          </motion.div>
        ) : (

          /* ==========================================
             SAVED PROPERTY GRID
          ========================================== */

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {savedProperties.map((property, index) => (

              <motion.article
                key={property.id}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                className="group overflow-hidden rounded-[27px] border border-white/[0.08] bg-[#0D090B]/80 shadow-[0_20px_70px_rgba(0,0,0,.4)]"
              >

                {/* IMAGE */}

                <div className="relative h-[260px] overflow-hidden">

                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                  {/* REMOVE */}

                  <button
                    type="button"
                    onClick={() =>
                      removeFavorite(property.id)
                    }
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-red-300/20 bg-black/40 text-red-300 backdrop-blur-xl transition hover:bg-red-500/20"
                    title="Remove from saved"
                  >
                    <Trash2 size={15} />
                  </button>

                  {/* RATING */}

                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl">

                    <Star
                      size={11}
                      fill="currentColor"
                      className="text-[#E2A4B1]"
                    />

                    <span className="text-[10px] font-medium">
                      {property.rating}
                    </span>

                    <span className="text-[9px] text-white/30">
                      ({property.reviews})
                    </span>

                  </div>

                </div>

                {/* CONTENT */}

                <div className="p-5">

                  {/* LOCATION */}

                  <div className="flex items-center gap-1.5 text-white/35">

                    <MapPin size={12} />

                    <span className="text-[10px]">
                      {property.location}
                    </span>

                  </div>

                  {/* TITLE */}

                  <h2 className="mt-2 text-lg font-medium text-white/90">
                    {property.title}
                  </h2>

                  {/* FEATURES */}

                  <div className="mt-4 flex items-center gap-4 text-white/35">

                    <div className="flex items-center gap-1.5">
                      <BedDouble size={14} />

                      <span className="text-[10px]">
                        {property.beds} Beds
                      </span>
                    </div>

                    <div className="h-3 w-px bg-white/10" />

                    <div className="flex items-center gap-1.5">
                      <Bath size={14} />

                      <span className="text-[10px]">
                        {property.baths} Baths
                      </span>
                    </div>

                  </div>

                  <div className="my-5 h-px bg-white/[0.06]" />

                  {/* BOTTOM */}

                  <div className="flex items-center justify-between">

                    <div>
                      <span className="text-xl font-semibold">
                        ${property.price}
                      </span>

                      <span className="ml-1 text-[10px] text-white/30">
                        / night
                      </span>
                    </div>

                    <Link
                      to={`/property/${property.id}`}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[10px] font-medium text-white/55 transition hover:border-[#A72A47]/40 hover:bg-[#7B1730]/15 hover:text-white"
                    >
                      View

                      <ArrowUpRight size={13} />
                    </Link>

                  </div>

                </div>

              </motion.article>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}

export default Saved;