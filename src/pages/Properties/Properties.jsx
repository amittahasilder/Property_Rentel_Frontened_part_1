import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  X,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import properties from "../../data/properties";

/* =========================================================
   FILTERS
========================================================= */

const categories = [
  "All",
  "Apartments",
  "Villas",
  "Houses",
  "Beach",
  "Luxury",
];

const priceRanges = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under $150", min: 0, max: 150 },
  { label: "$150 - $300", min: 150, max: 300 },
  { label: "$300 - $500", min: 300, max: 500 },
  { label: "$500+", min: 500, max: Infinity },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

function Properties() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(priceRanges[0]);
  const [sortBy, setSortBy] = useState("recommended");

  const [favorites, setFavorites] = useState([]);

  const [showFilters, setShowFilters] = useState(false);

  /* =======================================================
     FAVORITE
  ======================================================= */

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  /* =======================================================
     RESET FILTERS
  ======================================================= */

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setPriceRange(priceRanges[0]);
    setSortBy("recommended");
  };

  /* =======================================================
     FILTER + SEARCH + SORT
  ======================================================= */

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    /* SEARCH */

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((property) => {
        const searchableText = `
          ${property.title || ""}
          ${property.location || ""}
          ${property.type || ""}
          ${property.city || ""}
          ${property.country || ""}
        `.toLowerCase();

        return searchableText.includes(query);
      });
    }

    /* CATEGORY */

    if (activeCategory !== "All") {
      result = result.filter(
        (property) =>
          property.type?.toLowerCase() ===
          activeCategory.toLowerCase()
      );
    }

    /* PRICE */

    result = result.filter((property) => {
      const price = Number(property.price) || 0;

      return (
        price >= priceRange.min &&
        price <= priceRange.max
      );
    });

    /* SORT */

    if (sortBy === "price-low") {
      result.sort(
        (a, b) =>
          Number(a.price || 0) -
          Number(b.price || 0)
      );
    }

    if (sortBy === "price-high") {
      result.sort(
        (a, b) =>
          Number(b.price || 0) -
          Number(a.price || 0)
      );
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) =>
          Number(b.rating || 0) -
          Number(a.rating || 0)
      );
    }

    return result;
  }, [
    search,
    activeCategory,
    priceRange,
    sortBy,
  ]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070506] text-white">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">

        <motion.div
          animate={{
            opacity: [0.08, 0.16, 0.08],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-[15%] top-[5%] h-[600px] w-[600px] rounded-full bg-[#7B1730]/30 blur-[160px]"
        />

        <motion.div
          animate={{
            opacity: [0.05, 0.14, 0.05],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-[15%] top-[30%] h-[600px] w-[600px] rounded-full bg-[#B52D4D]/20 blur-[160px]"
        />

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070506_100%)]" />
      </div>

      {/* =====================================================
          PAGE CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-[1450px] px-5 pb-28 pt-36 sm:px-8 lg:pt-40">

        {/* ===================================================
            HEADER
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >

          <div>

            {/* LABEL */}

            <div className="mb-5 flex items-center gap-2">

              <Sparkles
                size={14}
                className="text-[#D65370]"
              />

              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D65370]">
                Premium Collection
              </span>

            </div>

            {/* TITLE */}

            <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-7xl">
              Find your{" "}
              <span className="bg-gradient-to-r from-white via-[#E8B1BE] to-[#A72A47] bg-clip-text text-transparent">
                perfect stay.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
              Explore our curated collection of premium
              apartments, villas, houses and unforgettable
              destinations.
            </p>

          </div>

          {/* PROPERTY COUNT */}

          <div className="hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 backdrop-blur-xl sm:block">

            <p className="text-2xl font-semibold">
              {filteredProperties.length}
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/30">
              Properties found
            </p>

          </div>

        </motion.div>

        {/* ===================================================
            SEARCH BAR
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.15,
            duration: 0.7,
          }}
          className="relative mt-12"
        >

          <div className="absolute -inset-4 rounded-[35px] bg-[#8F2039]/10 blur-[45px]" />

          <div className="relative flex flex-col gap-2 rounded-[28px] border border-white/[0.1] bg-[#0D090B]/90 p-2 shadow-[0_30px_100px_rgba(0,0,0,.6)] backdrop-blur-3xl md:flex-row">

            {/* SEARCH INPUT */}

            <div className="relative flex flex-1 items-center">

              <Search
                size={18}
                className="absolute left-5 text-white/30"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by location, property name or type..."
                className="h-14 w-full rounded-[20px] border border-transparent bg-white/[0.025] pl-13 pr-12 text-sm text-white outline-none placeholder:text-white/25 transition focus:border-[#A72A47]/30 focus:bg-[#8F2039]/5"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-4 flex h-8 w-8 items-center justify-center rounded-full text-white/30 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={15} />
                </button>
              )}

            </div>

            {/* FILTER BUTTON */}

            <motion.button
              type="button"
              whileTap={{
                scale: 0.96,
              }}
              onClick={() =>
                setShowFilters(!showFilters)
              }
              className={`flex h-14 items-center justify-center gap-2 rounded-[20px] border px-6 text-sm transition ${
                showFilters
                  ? "border-[#A72A47]/40 bg-[#8F2039]/15 text-white"
                  : "border-white/[0.07] bg-white/[0.025] text-white/55 hover:border-[#A72A47]/30 hover:text-white"
              }`}
            >
              <SlidersHorizontal size={16} />

              Filters

              <span className="rounded-full bg-[#A72A47]/20 px-2 py-0.5 text-[9px] text-[#D65370]">
                {activeCategory !== "All" ||
                priceRange !== priceRanges[0]
                  ? "ON"
                  : " "}
              </span>
            </motion.button>

          </div>

        </motion.div>

        {/* ===================================================
            FILTER PANEL
        =================================================== */}

        <AnimatePresence>

          {showFilters && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
                y: -10,
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: 0,
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: -10,
              }}
              transition={{
                duration: 0.35,
              }}
              className="overflow-hidden"
            >

              <div className="mt-4 rounded-[28px] border border-white/[0.08] bg-[#0D090B]/90 p-5 shadow-2xl backdrop-blur-2xl sm:p-7">

                <div className="grid gap-8 lg:grid-cols-2">

                  {/* CATEGORY */}

                  <div>

                    <div className="mb-4 flex items-center justify-between">

                      <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/35">
                        Property Type
                      </p>

                    </div>

                    <div className="flex flex-wrap gap-2">

                      {categories.map((category) => {
                        const active =
                          activeCategory === category;

                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() =>
                              setActiveCategory(category)
                            }
                            className={`rounded-full border px-4 py-2.5 text-xs transition ${
                              active
                                ? "border-[#A72A47]/50 bg-[#8F2039]/20 text-white shadow-[0_8px_25px_rgba(143,32,57,.15)]"
                                : "border-white/[0.07] bg-white/[0.025] text-white/40 hover:border-[#A72A47]/30 hover:text-white"
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}

                    </div>

                  </div>

                  {/* PRICE */}

                  <div>

                    <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/35">
                      Price per night
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {priceRanges.map((range) => {
                        const active =
                          priceRange.label ===
                          range.label;

                        return (
                          <button
                            key={range.label}
                            type="button"
                            onClick={() =>
                              setPriceRange(range)
                            }
                            className={`rounded-full border px-4 py-2.5 text-xs transition ${
                              active
                                ? "border-[#A72A47]/50 bg-[#8F2039]/20 text-white"
                                : "border-white/[0.07] bg-white/[0.025] text-white/40 hover:border-[#A72A47]/30 hover:text-white"
                            }`}
                          >
                            {range.label}
                          </button>
                        );
                      })}

                    </div>

                  </div>

                </div>

                {/* RESET */}

                <div className="mt-7 flex justify-end border-t border-white/[0.06] pt-5">

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs text-white/35 transition hover:text-[#D65370]"
                  >
                    Reset all filters
                  </button>

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

        {/* ===================================================
            CATEGORY BAR + SORT
        =================================================== */}

        <div className="mt-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

          {/* CATEGORIES */}

          <div className="overflow-x-auto pb-2">

            <div className="flex min-w-max items-center gap-2">

              {categories.map((category) => {
                const active =
                  activeCategory === category;

                return (
                  <motion.button
                    key={category}
                    type="button"
                    whileTap={{
                      scale: 0.95,
                    }}
                    onClick={() =>
                      setActiveCategory(category)
                    }
                    className={`rounded-full border px-5 py-2.5 text-xs font-medium transition ${
                      active
                        ? "border-[#A72A47]/40 bg-gradient-to-r from-[#8F203D] to-[#5B1225] text-white shadow-[0_8px_25px_rgba(143,32,61,.2)]"
                        : "border-white/[0.07] bg-white/[0.02] text-white/35 hover:border-white/15 hover:text-white/70"
                    }`}
                  >
                    {category}
                  </motion.button>
                );
              })}

            </div>

          </div>

          {/* SORT */}

          <div className="relative flex shrink-0 items-center gap-3">

            <span className="text-[9px] uppercase tracking-[0.2em] text-white/25">
              Sort
            </span>

            <div className="relative">

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className="appearance-none rounded-full border border-white/[0.08] bg-[#0D090B] py-2.5 pl-4 pr-10 text-xs text-white/60 outline-none transition hover:border-[#A72A47]/30 focus:border-[#A72A47]/40"
              >
                <option value="recommended">
                  Recommended
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>
              </select>

              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/30"
              />

            </div>

          </div>

        </div>

        {/* ===================================================
            RESULT INFO
        =================================================== */}

        <div className="mt-10 flex items-center justify-between">

          <div>

            <p className="text-sm font-medium text-white/75">
              {filteredProperties.length}{" "}
              {filteredProperties.length === 1
                ? "property"
                : "properties"}
            </p>

            {(search ||
              activeCategory !== "All" ||
              priceRange !== priceRanges[0]) && (
              <p className="mt-1 text-[10px] text-white/25">
                Results matching your filters
              </p>
            )}

          </div>

          <div className="hidden text-[9px] uppercase tracking-[0.2em] text-white/20 sm:block">
            Curated for you
          </div>

        </div>

        {/* ===================================================
            PROPERTY GRID
        =================================================== */}

        <motion.div
          layout
          className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">

            {filteredProperties.map(
              (property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                  favorite={favorites.includes(
                    property.id
                  )}
                  onFavorite={() =>
                    toggleFavorite(property.id)
                  }
                />
              )
            )}

          </AnimatePresence>

        </motion.div>

        {/* ===================================================
            EMPTY STATE
        =================================================== */}

        {filteredProperties.length === 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-8 rounded-[30px] border border-white/[0.07] bg-white/[0.02] px-6 py-20 text-center"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035]">
              <Search
                size={24}
                className="text-white/25"
              />
            </div>

            <h2 className="mt-6 text-xl font-medium">
              No properties found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/30">
              Try changing your search, property type
              or price range to discover more stays.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-[#8F2039] to-[#571224] px-6 py-3 text-xs font-semibold text-white transition hover:-translate-y-0.5"
            >
              Clear filters
            </button>

          </motion.div>
        )}

        {/* ===================================================
            BOTTOM CTA
        =================================================== */}

        {filteredProperties.length > 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="mt-20 flex flex-col items-center justify-center text-center"
          >

            <div className="mb-4 flex items-center gap-2">

              <Sparkles
                size={13}
                className="text-[#B84A67]"
              />

              <span className="text-[9px] uppercase tracking-[0.25em] text-white/25">
                Your next stay awaits
              </span>

            </div>

            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Find somewhere{" "}
              <span className="text-[#C44B68]">
                unforgettable.
              </span>
            </h2>

          </motion.div>
        )}

      </div>
    </main>
  );
}

/* =========================================================
   PROPERTY CARD
========================================================= */

function PropertyCard({
  property,
  index,
  favorite,
  onFavorite,
}) {
  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 35,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.94,
      }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative"
    >

      {/* CARD GLOW */}

      <div className="pointer-events-none absolute -inset-3 rounded-[32px] bg-[#8F2039]/0 blur-2xl transition duration-700 group-hover:bg-[#8F2039]/10" />

      {/* CARD */}

      <div className="relative overflow-hidden rounded-[27px] border border-white/[0.08] bg-[#0D090B]/85 shadow-[0_20px_70px_rgba(0,0,0,.45)] backdrop-blur-xl transition duration-500 group-hover:border-[#A72A47]/30">

        {/* IMAGE */}

        <div className="relative h-[285px] overflow-hidden">

          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-[1.08]"
          />

          {/* OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

          <div className="absolute inset-0 bg-gradient-to-br from-[#73152E]/20 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

          {/* TYPE */}

          <div className="absolute left-4 top-4">

            <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/75 backdrop-blur-xl">
              {property.type}
            </span>

          </div>

          {/* FAVORITE */}

          <motion.button
            type="button"
            onClick={onFavorite}
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.85,
            }}
            className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition ${
              favorite
                ? "border-[#C54A68]/40 bg-[#75152E]/60 text-[#E06A83]"
                : "border-white/15 bg-black/40 text-white/80 hover:border-white/30"
            }`}
          >
            <motion.div
              animate={
                favorite
                  ? {
                      scale: [1, 1.35, 1],
                    }
                  : {}
              }
              transition={{
                duration: 0.3,
              }}
            >
              <Heart
                size={16}
                fill={
                  favorite
                    ? "currentColor"
                    : "none"
                }
              />
            </motion.div>
          </motion.button>

          {/* RATING */}

          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 backdrop-blur-xl">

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

            <span className="truncate text-[10px]">
              {property.location}
            </span>

          </div>

          {/* TITLE */}

          <h3 className="mt-2 truncate text-lg font-medium tracking-[-0.02em] text-white/90 transition group-hover:text-white">
            {property.title}
          </h3>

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

          {/* DIVIDER */}

          <div className="my-5 h-px bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent" />

          {/* BOTTOM */}

          <div className="flex items-center justify-between gap-4">

            {/* PRICE */}

            <div>

              <div className="flex items-end gap-1">

                <span className="text-xl font-semibold tracking-tight">
                  ${property.price}
                </span>

                <span className="mb-0.5 text-[10px] text-white/30">
                  / night
                </span>

              </div>

            </div>

            {/* VIEW */}

            <Link
              to={`/property/${property.id}`}
              className="group/button flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-[10px] font-medium text-white/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A72A47]/40 hover:bg-[#7B1730]/15 hover:text-white"
            >
              View

              <ArrowUpRight
                size={13}
                className="transition duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />
            </Link>

          </div>

        </div>

      </div>

    </motion.article>
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default Properties;