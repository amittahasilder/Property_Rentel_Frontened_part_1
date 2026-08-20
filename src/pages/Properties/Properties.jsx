import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  BedDouble,
  Bath,
  Users,
  ArrowUpRight,
  Heart,
  Sparkles,
  X,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";

import properties from "../../data/properties";

/* =========================================================
   ANIMATION VARIANTS
========================================================= */

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/* =========================================================
   PROPERTIES
========================================================= */

function Properties() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(500);
  const [favorites, setFavorites] = useState([]);

  /* =======================================================
     PROPERTY TYPES
  ======================================================= */

  const propertyTypes = [
    "All",
    ...new Set(properties.map((property) => property.type)),
  ];

  /* =======================================================
     FILTER
  ======================================================= */

  const filteredProperties = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchText) ||
        property.location.toLowerCase().includes(searchText) ||
        property.type.toLowerCase().includes(searchText);

      const matchesType =
        activeType === "All" ||
        property.type === activeType;

      const matchesPrice =
        property.price <= maxPrice;

      return (
        matchesSearch &&
        matchesType &&
        matchesPrice
      );
    });
  }, [search, activeType, maxPrice]);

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
     CLEAR FILTER
  ======================================================= */

  const clearFilters = () => {
    setSearch("");
    setActiveType("All");
    setMaxPrice(500);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070506] px-5 pb-28 pt-32 text-white sm:px-8">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-[180px] top-[80px] h-[600px] w-[600px] rounded-full bg-[#76152E]/25 blur-[160px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 1.12, 1],
            opacity: [0.08, 0.18, 0.08],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-[180px] top-[35%] h-[600px] w-[600px] rounded-full bg-[#B52D4D]/20 blur-[170px]"
        />

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,#070506_90%)]" />
      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="relative mx-auto max-w-[1450px]">

        {/* ===================================================
            HERO HEADER
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-12"
        >

          {/* Badge */}

          <motion.div
            whileHover={{
              y: -2,
              scale: 1.02,
            }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A72A47]/30 bg-[#7B1730]/10 px-4 py-2 backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D65370] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D65370]" />
            </span>

            <Sparkles
              size={13}
              className="text-[#D65370]"
            />

            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#D65370]">
              Explore Rentora
            </span>
          </motion.div>

          {/* Heading */}

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.065em] sm:text-6xl lg:text-[78px]">
            Find somewhere
            <br />

            <span className="bg-gradient-to-r from-white via-[#E9B5C1] to-[#B52D4D] bg-clip-text text-transparent">
              worth staying.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
            Explore beautifully curated homes, private villas,
            sophisticated apartments and unforgettable spaces
            designed around the way you want to live.
          </p>

        </motion.div>

        {/* ===================================================
            SEARCH PANEL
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
            delay: 0.15,
            duration: 0.7,
          }}
          className="relative mb-8"
        >

          {/* Glow */}

          <div className="pointer-events-none absolute -inset-5 rounded-[40px] bg-[#8F2039]/10 blur-[60px]" />

          <div className="relative rounded-[30px] border border-white/[0.09] bg-[#0B080A]/85 p-2 shadow-[0_35px_100px_rgba(0,0,0,.55)] backdrop-blur-3xl">

            <div className="flex flex-col gap-2 lg:flex-row">

              {/* SEARCH */}

              <div className="group flex flex-1 items-center gap-3 rounded-[22px] border border-white/[0.06] bg-white/[0.025] px-5 transition-all duration-500 focus-within:border-[#A72A47]/40 focus-within:bg-[#8F2039]/[0.06]">

                <motion.div
                  whileHover={{
                    rotate: -8,
                    scale: 1.1,
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.035]"
                >
                  <Search
                    size={17}
                    className="text-white/35"
                  />
                </motion.div>

                <div className="w-full">

                  <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/25">
                    Search
                  </p>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Property, city or location..."
                    className="w-full bg-transparent py-1 text-sm text-white outline-none placeholder:text-white/25"
                  />

                </div>

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="text-white/30 transition hover:text-white"
                  >
                    <X size={15} />
                  </button>
                )}

              </div>

              {/* FILTER */}

              <motion.button
                type="button"
                whileHover={{
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                onClick={() =>
                  setShowFilters((prev) => !prev)
                }
                className={`flex items-center justify-center gap-2 rounded-[22px] border px-7 py-4 text-sm transition-all duration-300 ${
                  showFilters
                    ? "border-[#A72A47]/40 bg-[#8F2039]/15 text-white"
                    : "border-white/[0.07] bg-white/[0.025] text-white/50 hover:border-[#A72A47]/30 hover:text-white"
                }`}
              >

                <SlidersHorizontal size={16} />

                Filters

                {showFilters && (
                  <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#D65370]" />
                )}

              </motion.button>

            </div>

            {/* FILTER PANEL */}

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="overflow-hidden"
                >

                  <div className="mt-2 rounded-[24px] border border-white/[0.06] bg-black/20 p-5">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                      <div>

                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
                          Maximum nightly price
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <input
                            type="range"
                            min="100"
                            max="500"
                            step="10"
                            value={maxPrice}
                            onChange={(e) =>
                              setMaxPrice(
                                Number(e.target.value)
                              )
                            }
                            className="w-56 accent-[#A72A47]"
                          />

                          <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/70">
                            ${maxPrice}
                          </span>

                        </div>

                      </div>

                      <button
                        type="button"
                        onClick={clearFilters}
                        className="self-start rounded-full border border-white/[0.08] px-4 py-2 text-xs text-white/40 transition hover:border-[#A72A47]/30 hover:text-white"
                      >
                        Reset Filters
                      </button>

                    </div>

                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </motion.div>

        {/* ===================================================
            CATEGORY FILTER
        =================================================== */}

        <div className="mb-10">

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">

            {propertyTypes.map((type) => {

              const active =
                activeType === type;

              return (
                <motion.button
                  key={type}
                  type="button"
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  onClick={() =>
                    setActiveType(type)
                  }
                  className={`relative whitespace-nowrap overflow-hidden rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 ${
                    active
                      ? "border-[#A72A47]/50 bg-[#8F2039]/25 text-white shadow-[0_0_30px_rgba(143,32,57,.15)]"
                      : "border-white/[0.07] bg-white/[0.025] text-white/40 hover:border-[#A72A47]/30 hover:bg-[#8F2039]/10 hover:text-white"
                  }`}
                >

                  {active && (
                    <motion.span
                      layoutId="activeCategory"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8F2039]/20 to-transparent"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2">

                    {active && (
                      <Check
                        size={12}
                        className="text-[#D65370]"
                      />
                    )}

                    {type}

                  </span>

                </motion.button>
              );
            })}

          </div>

        </div>

        {/* ===================================================
            RESULTS HEADER
        =================================================== */}

        <motion.div
          layout
          className="mb-6 flex items-end justify-between"
        >

          <div>

            <p className="text-sm font-medium text-white/70">
              {filteredProperties.length}{" "}
              {filteredProperties.length === 1
                ? "property"
                : "properties"}
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/20">
              Curated for your next stay
            </p>

          </div>

          {(search ||
            activeType !== "All" ||
            maxPrice !== 500) && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-[#D65370] transition hover:text-white"
            >
              Clear all
            </button>
          )}

        </motion.div>

        {/* ===================================================
            PROPERTY GRID
        =================================================== */}

        <AnimatePresence mode="popLayout">

          {filteredProperties.length > 0 ? (

            <motion.div
              layout
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >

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
                      toggleFavorite(
                        property.id
                      )
                    }
                  />
                )
              )}

            </motion.div>

          ) : (

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="rounded-[32px] border border-white/[0.08] bg-white/[0.025] py-28 text-center backdrop-blur-xl"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[25px] border border-white/[0.08] bg-white/[0.035]">
                <Search
                  size={26}
                  className="text-white/25"
                />
              </div>

              <h3 className="mt-6 text-xl font-medium text-white/75">
                No properties found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-white/30">
                Try another location, property type
                or price range.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 rounded-full bg-gradient-to-r from-[#A52B48] to-[#571224] px-6 py-3 text-xs font-semibold shadow-[0_10px_40px_rgba(143,32,57,.25)]"
              >
                Explore All Properties
              </button>

            </motion.div>

          )}

        </AnimatePresence>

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
      variants={itemVariants}
      layout
      whileHover={{
        y: -10,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-[#0D090B] shadow-[0_25px_80px_rgba(0,0,0,.45)] transition-all duration-500 hover:border-[#A72A47]/35 hover:shadow-[0_35px_100px_rgba(100,20,40,.22)]"
    >

      {/* CARD GLOW */}

      <div className="pointer-events-none absolute -inset-20 -z-10 bg-[#8F2039]/0 blur-[80px] transition-all duration-700 group-hover:bg-[#8F2039]/10" />

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <div className="relative h-[300px] overflow-hidden">

        <motion.img
          src={property.image}
          alt={property.title}
          loading={index < 3 ? "eager" : "lazy"}
          className="h-full w-full object-cover"
          whileHover={{
            scale: 1.09,
          }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90" />

        <div className="absolute inset-0 bg-gradient-to-br from-[#7B1730]/20 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

        {/* ===================================================
            TOP BADGE
        =================================================== */}

        <div className="absolute left-4 top-4">

          <span className="rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur-xl">
            {property.type}
          </span>

        </div>

        {/* ===================================================
            FAVORITE
        =================================================== */}

        <motion.button
          type="button"
          whileHover={{
            scale: 1.12,
          }}
          whileTap={{
            scale: 0.88,
          }}
          onClick={onFavorite}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
            favorite
              ? "border-[#D65370]/40 bg-[#78172F]/60 text-[#E16A85]"
              : "border-white/10 bg-black/40 text-white/70 hover:border-white/20 hover:bg-black/60"
          }`}
        >
          <Heart
            size={16}
            fill={
              favorite
                ? "currentColor"
                : "none"
            }
          />
        </motion.button>

        {/* ===================================================
            RATING
        =================================================== */}

        <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 backdrop-blur-xl">

          <Star
            size={12}
            fill="currentColor"
            className="text-[#E2A4B1]"
          />

          <span className="text-[11px] font-medium">
            {property.rating}
          </span>

          <span className="text-[9px] text-white/30">
            ({property.reviews})
          </span>

        </div>

        {/* LOCATION */}

        <div className="absolute bottom-4 left-4 max-w-[65%]">

          <div className="flex items-center gap-1.5 text-white/60">

            <MapPin size={12} />

            <span className="truncate text-[11px]">
              {property.location}
            </span>

          </div>

        </div>

      </div>

      {/* =====================================================
          CARD CONTENT
      ===================================================== */}

      <div className="p-5">

        <div className="flex items-start justify-between gap-4">

          <div className="min-w-0">

            <h2 className="truncate text-[17px] font-medium tracking-tight text-white">
              {property.title}
            </h2>

            <p className="mt-1 line-clamp-1 text-xs text-white/30">
              {property.description}
            </p>

          </div>

          <div className="shrink-0 text-right">

            <p className="text-lg font-semibold">
              ${property.price}
            </p>

            <p className="text-[9px] uppercase tracking-[0.15em] text-white/25">
              / night
            </p>

          </div>

        </div>

        {/* ===================================================
            DETAILS
        =================================================== */}

        <div className="mt-5 flex items-center justify-between border-y border-white/[0.06] py-4">

          <InfoItem
            icon={<BedDouble size={14} />}
            value={`${property.beds} Beds`}
          />

          <InfoItem
            icon={<Bath size={14} />}
            value={`${property.baths} Baths`}
          />

          <InfoItem
            icon={<Users size={14} />}
            value={`${property.guests} Guests`}
          />

        </div>

        {/* ===================================================
            VIEW BUTTON
        =================================================== */}

        <Link
          to={`/property/${property.id}`}
          className="group/button relative mt-5 flex items-center justify-between overflow-hidden rounded-[17px] border border-white/[0.07] bg-white/[0.035] px-4 py-3.5 text-xs font-medium text-white/60 transition-all duration-500 hover:border-[#A72A47]/40 hover:bg-[#8F2039]/15 hover:text-white"
        >

          <span className="relative z-10">
            View Property
          </span>

          <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.05] transition-all duration-500 group-hover/button:bg-[#A72A47]/30">

            <ArrowUpRight
              size={14}
              className="transition-transform duration-500 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
            />

          </span>

          {/* Shine */}

          <motion.span
            initial={{
              x: "-120%",
            }}
            whileHover={{
              x: "120%",
            }}
            transition={{
              duration: 0.7,
            }}
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
          />

        </Link>

      </div>

    </motion.article>
  );
}

/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({ icon, value }) {
  return (
    <div className="flex items-center gap-1.5 text-white/35">

      <span className="transition-colors duration-300 group-hover:text-[#D65370]">
        {icon}
      </span>

      <span className="text-[10px]">
        {value}
      </span>

    </div>
  );
}

export default Properties;