import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  ChevronDown,
  Plus,
  Minus,
  Heart,
  Star,
  Sparkles,
  ArrowUpRight,
  ArrowDown,
  Home,
} from "lucide-react";

/* =========================================================
   LOCATION DATA
========================================================= */

const locations = [
  {
    name: "Dhaka",
    country: "Bangladesh",
  },
  {
    name: "Cox's Bazar",
    country: "Bangladesh",
  },
  {
    name: "Sylhet",
    country: "Bangladesh",
  },
  {
    name: "Chattogram",
    country: "Bangladesh",
  },
  {
    name: "Dubai",
    country: "United Arab Emirates",
  },
  {
    name: "London",
    country: "United Kingdom",
  },
];

/* =========================================================
   HERO COMPONENT
========================================================= */

function Hero() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
  });

  const [activeSearch, setActiveSearch] = useState(null);

  const [favorite, setFavorite] = useState(false);

  /* =======================================================
     TOTAL GUESTS
  ======================================================= */

  const totalGuests =
    guests.adults + guests.children;

  /* =======================================================
     UPDATE GUESTS
  ======================================================= */

  const updateGuests = (type, amount) => {
    setGuests((prev) => ({
      ...prev,
      [type]: Math.max(
        type === "adults" ? 1 : 0,
        prev[type] + amount
      ),
    }));
  };

  /* =======================================================
     CLOSE SEARCH DROPDOWN
  ======================================================= */

  const closeSearch = () => {
    setActiveSearch(null);
  };

  /* =======================================================
     SEARCH FUNCTION
  ======================================================= */

  const handleSearch = () => {
    console.log({
      location,
      checkIn,
      checkOut,
      guests,
    });

    alert(
      `Searching properties in ${
        location || "all locations"
      }`
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#070506] text-white"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Main left glow */}

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.22, 0.12],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-[15%] top-[5%] h-[600px] w-[600px] rounded-full bg-[#76152E]/30 blur-[150px]"
        />

        {/* Right glow */}

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.18, 0.08],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-[15%] top-[15%] h-[600px] w-[600px] rounded-full bg-[#B52D4D]/20 blur-[160px]"
        />

        {/* Bottom glow */}

        <motion.div
          animate={{
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute bottom-[-250px] left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#641329]/20 blur-[160px]"
        />

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Vignette */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070506_100%)]" />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-[1450px] px-5 pt-28 sm:px-8">

        {/* ===================================================
            HERO GRID
        =================================================== */}

        <div className="grid min-h-[720px] items-center gap-12 pb-20 lg:grid-cols-[0.9fr_1.1fr]">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10"
          >

            {/* Badge */}

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
              }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A72A47]/30 bg-[#7B1730]/10 px-4 py-2 backdrop-blur-xl"
            >

              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D65370] shadow-[0_0_15px_#D65370]" />

              <Sparkles
                size={13}
                className="text-[#D65370]"
              />

              <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#D65370]">
                Premium Property Rental
              </span>

            </motion.div>

            {/* Heading */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
                duration: 0.8,
              }}
              className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-[76px]"
            >
              Find a place

              <br />

              <span className="bg-gradient-to-r from-white via-[#E9B5C1] to-[#B52D4D] bg-clip-text text-transparent">
                worth coming home to.
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base"
            >
              Discover beautifully curated homes,
              sophisticated apartments and unforgettable
              spaces designed around the way you want to live.
            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.55,
              }}
              className="mt-8 flex flex-wrap gap-3"
            >

              <motion.a
                href="#properties"
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A52B48] to-[#571224] px-6 py-3.5 text-sm font-semibold shadow-[0_15px_50px_rgba(143,32,57,.25)]"
              >
                Explore Properties

                <ArrowUpRight
                  size={17}
                  className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{
                  y: -3,
                }}
                className="rounded-full border border-white/[0.09] bg-white/[0.025] px-6 py-3.5 text-sm text-white/65 backdrop-blur-xl"
              >
                Learn More
              </motion.a>

            </motion.div>

            {/* Stats */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.8,
              }}
              className="mt-12 flex items-center gap-6 sm:gap-8"
            >

              <Stat
                number="2.5K+"
                label="Properties"
              />

              <StatDivider />

              <Stat
                number="98%"
                label="Happy Guests"
              />

              <StatDivider />

              <Stat
                number="4.9"
                label="Rating"
              />

            </motion.div>

          </motion.div>

          {/* =================================================
              RIGHT PROPERTY IMAGE
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              x: 35,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >

            {/* Glow */}

            <div className="absolute inset-10 rounded-[45px] bg-[#8F2039]/20 blur-[90px]" />

            {/* Image Card */}

            <motion.div
              whileHover={{
                scale: 1.01,
              }}
              className="group relative h-[470px] overflow-hidden rounded-[35px] border border-white/[0.1] bg-[#111] shadow-[0_40px_120px_rgba(0,0,0,.7)] sm:h-[570px]"
            >

              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
                alt="Luxury modern property"
                className="h-full w-full object-cover transition duration-[1400ms] group-hover:scale-[1.06]"
              />

              {/* Image overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />

              <div className="absolute inset-0 bg-gradient-to-br from-[#75152E]/25 via-transparent to-transparent" />

              {/* Favorite */}

              <motion.button
                type="button"
                whileHover={{
                  scale: 1.1,
                }}
                whileTap={{
                  scale: 0.9,
                }}
                onClick={() =>
                  setFavorite((prev) => !prev)
                }
                className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl ${
                  favorite
                    ? "border-[#D65370]/40 bg-[#78172F]/50 text-[#E16A85]"
                    : "border-white/15 bg-black/30 text-white"
                }`}
              >
                <Heart
                  size={18}
                  fill={
                    favorite
                      ? "currentColor"
                      : "none"
                  }
                />
              </motion.button>

              {/* Property Info */}

              <div className="absolute bottom-5 left-5 right-5 rounded-[22px] border border-white/10 bg-black/45 p-5 backdrop-blur-2xl sm:left-6 sm:right-6">

                <div className="flex items-end justify-between gap-4">

                  <div>

                    <div className="mb-2 flex items-center gap-1.5 text-white/50">

                      <MapPin size={13} />

                      <span className="text-[11px]">
                        Los Angeles, California
                      </span>

                    </div>

                    <h3 className="text-lg font-medium">
                      The Modern Residence
                    </h3>

                    <p className="mt-1 text-xs text-white/40">
                      4 Beds · 3 Baths · 2,450 sq ft
                    </p>

                  </div>

                  <div className="text-right">

                    <div className="mb-1 flex items-center justify-end gap-1 text-[#E2A4B1]">

                      <Star
                        size={12}
                        fill="currentColor"
                      />

                      <span className="text-xs">
                        4.9
                      </span>

                    </div>

                    <p className="text-xl font-semibold">
                      $420
                    </p>

                    <p className="text-[10px] text-white/35">
                      / night
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

            {/* Floating Card */}

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-5 top-10 hidden rounded-2xl border border-white/10 bg-black/55 px-4 py-3 shadow-2xl backdrop-blur-2xl sm:block"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C1730]/25">
                  <Home
                    size={16}
                    className="text-[#D65370]"
                  />
                </div>

                <div>

                  <p className="text-[10px] text-white/35">
                    Premium stays
                  </p>

                  <p className="text-xs font-medium">
                    2,500+ places
                  </p>

                </div>

              </div>

            </motion.div>

          </motion.div>
        </div>

        {/* =====================================================
            PREMIUM SEARCH PANEL
        ===================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            delay: 0.75,
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-50 mx-auto -mt-10 max-w-6xl pb-16"
        >

          {/* Ambient Glow */}

          <motion.div
            animate={{
              opacity: [0.25, 0.5, 0.25],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -inset-8 rounded-[50px] bg-[#8F2039]/15 blur-[75px]"
          />

          {/* Outer Glass */}

          <div className="relative rounded-[34px] border border-white/[0.12] bg-[#090708]/90 p-2 shadow-[0_40px_120px_rgba(0,0,0,0.8),0_0_80px_rgba(125,25,50,0.12)] backdrop-blur-[35px]">

            {/* Top Reflection */}

            <div className="pointer-events-none absolute left-[8%] right-[8%] top-0 h-px bg-gradient-to-r from-transparent via-[#E16A85]/80 to-transparent" />

            {/* Inner */}

            <div className="relative overflow-visible rounded-[27px] border border-white/[0.055] bg-gradient-to-br from-white/[0.045] via-[#0D090B]/80 to-[#68152B]/[0.08]">

              <div className="grid lg:grid-cols-[1.35fr_1fr_1fr_1fr_auto]">

                {/* =================================================
                    LOCATION
                ================================================= */}

                <div className="relative">

                  <SearchField
                    icon={<MapPin size={15} />}
                    title="Location"
                    value={
                      location ||
                      "Where do you want to stay?"
                    }
                    active={
                      activeSearch === "location"
                    }
                    onClick={() =>
                      setActiveSearch(
                        activeSearch === "location"
                          ? null
                          : "location"
                      )
                    }
                  />

                  <AnimatePresence>
                    {activeSearch === "location" && (
                      <LocationDropdown
                        locations={locations}
                        onSelect={(item) => {
                          setLocation(
                            `${item.name}, ${item.country}`
                          );
                          closeSearch();
                        }}
                      />
                    )}
                  </AnimatePresence>

                </div>

                <SearchDivider />

                {/* =================================================
                    CHECK IN
                ================================================= */}

                <DateField
                  icon={<CalendarDays size={15} />}
                  title="Check in"
                  value={checkIn}
                  onChange={setCheckIn}
                />

                <SearchDivider />

                {/* =================================================
                    CHECK OUT
                ================================================= */}

                <DateField
                  icon={<CalendarDays size={15} />}
                  title="Check out"
                  value={checkOut}
                  min={checkIn}
                  onChange={setCheckOut}
                />

                <SearchDivider />

                {/* =================================================
                    GUESTS
                ================================================= */}

                <div className="relative">

                  <SearchField
                    icon={<Users size={15} />}
                    title="Guests"
                    value={`${totalGuests} ${
                      totalGuests === 1
                        ? "Guest"
                        : "Guests"
                    }`}
                    active={
                      activeSearch === "guests"
                    }
                    onClick={() =>
                      setActiveSearch(
                        activeSearch === "guests"
                          ? null
                          : "guests"
                      )
                    }
                  />

                  <AnimatePresence>
                    {activeSearch === "guests" && (
                      <GuestDropdown
                        guests={guests}
                        updateGuests={updateGuests}
                      />
                    )}
                  </AnimatePresence>

                </div>

                {/* =================================================
                    PREMIUM SEARCH BUTTON
                ================================================= */}

                <motion.button
                  type="button"
                  onClick={handleSearch}
                  whileHover={{
                    scale: 1.045,
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.94,
                  }}
                  className="group relative m-1.5 min-h-[76px] overflow-hidden rounded-[23px] bg-gradient-to-br from-[#B73555] via-[#8E203D] to-[#4D0E1D] px-7 shadow-[0_12px_45px_rgba(153,37,65,0.38)] transition-shadow duration-500 hover:shadow-[0_18px_65px_rgba(176,45,76,0.5)]"
                >

                  {/* Moving Light */}

                  <motion.div
                    animate={{
                      x: ["-160%", "190%"],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Inner Border */}

                  <div className="pointer-events-none absolute inset-[1px] rounded-[22px] border border-white/[0.14]" />

                  {/* Button Content */}

                  <div className="relative z-10 flex items-center justify-center gap-2.5">

                    <motion.div
                      whileHover={{
                        rotate: -10,
                        scale: 1.15,
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.12] backdrop-blur-sm"
                    >
                      <Search size={16} />
                    </motion.div>

                    <div className="text-left">

                      <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/55">
                        Discover
                      </p>

                      <p className="text-sm font-semibold tracking-tight">
                        Search
                      </p>

                    </div>

                  </div>

                  {/* Bottom Glow */}

                  <div className="pointer-events-none absolute bottom-0 left-[20%] right-[20%] h-px bg-white/30 blur-sm" />

                </motion.button>

              </div>

            </div>

          </div>

          {/* Search Hint */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.3,
            }}
            className="mt-4 flex items-center justify-center gap-2"
          >

            <Sparkles
              size={11}
              className="text-[#B84A67]"
            />

            <span className="text-[9px] uppercase tracking-[0.22em] text-white/25">
              Find your next beautiful stay
            </span>

          </motion.div>

        </motion.div>

        {/* Scroll */}

        <motion.div
          animate={{
            y: [0, 7, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="hidden items-center justify-center gap-2 pb-8 text-white/25 lg:flex"
        >

          <span className="text-[9px] uppercase tracking-[0.3em]">
            Scroll to explore
          </span>

          <ArrowDown size={13} />

        </motion.div>

      </div>
    </section>
  );
}

/* =========================================================
   SEARCH FIELD
========================================================= */

function SearchField({
  icon,
  title,
  value,
  active,
  onClick,
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{
        backgroundColor:
          "rgba(255,255,255,0.035)",
      }}
      className={`group relative w-full rounded-[24px] px-6 py-5 text-left transition-all duration-500 ${
        active
          ? "bg-[#8F2039]/10"
          : "bg-transparent"
      }`}
    >

      {/* Active Border */}

      {active && (
        <motion.div
          layoutId={`search-active-${title}`}
          className="absolute inset-0 rounded-[24px] border border-[#A72A47]/35 shadow-[inset_0_0_35px_rgba(167,42,71,0.08),0_0_25px_rgba(143,32,57,0.08)]"
        />
      )}

      <div className="relative">

        {/* Label */}

        <div className="flex items-center gap-2">

          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: -5,
            }}
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-all duration-300 ${
              active
                ? "border-[#A72A47]/30 bg-[#8F2039]/20 text-[#E06A83]"
                : "border-white/[0.06] bg-white/[0.035] text-white/35 group-hover:border-[#A72A47]/25 group-hover:bg-[#8F2039]/10 group-hover:text-[#D65370]"
            }`}
          >
            {icon}
          </motion.div>

          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.23em] ${
              active
                ? "text-[#D65370]"
                : "text-white/35"
            }`}
          >
            {title}
          </span>

        </div>

        {/* Value */}

        <div className="mt-3 flex items-center justify-between gap-3">

          <p
            className={`truncate text-[13px] font-medium transition-colors ${
              value.includes("Where")
                ? "text-white/30"
                : "text-white/75"
            }`}
          >
            {value}
          </p>

          <ChevronDown
            size={14}
            className={`shrink-0 text-white/20 transition duration-300 ${
              active
                ? "rotate-180 text-[#D65370]"
                : "group-hover:text-white/40"
            }`}
          />

        </div>

      </div>

    </motion.button>
  );
}

/* =========================================================
   DATE FIELD
========================================================= */

function DateField({
  icon,
  title,
  value,
  min,
  onChange,
}) {
  return (
    <label className="group block cursor-pointer rounded-[24px] px-6 py-5 transition-all duration-500 hover:bg-white/[0.035]">

      <div className="flex items-center gap-2">

        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.035] text-white/35 transition-all duration-300 group-hover:border-[#A72A47]/25 group-hover:bg-[#8F2039]/10 group-hover:text-[#D65370]">
          {icon}
        </div>

        <span className="text-[9px] font-semibold uppercase tracking-[0.23em] text-white/35">
          {title}
        </span>

      </div>

      <div className="mt-3">

        <input
          type="date"
          value={value}
          min={min || undefined}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className="w-full cursor-pointer bg-transparent text-[13px] font-medium text-white/60 outline-none [color-scheme:dark]"
        />

      </div>

    </label>
  );
}

/* =========================================================
   SEARCH DIVIDER
========================================================= */

function SearchDivider() {
  return (
    <div className="hidden items-center justify-center lg:flex">
      <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/[0.1] to-transparent" />
    </div>
  );
}

/* =========================================================
   LOCATION DROPDOWN
========================================================= */

function LocationDropdown({
  locations,
  onSelect,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 10,
        scale: 0.97,
      }}
      transition={{
        duration: 0.2,
      }}
      className="absolute left-2 right-2 top-[calc(100%+12px)] z-[999] rounded-[22px] border border-white/10 bg-[#100A0D]/[0.98] p-3 shadow-[0_30px_90px_rgba(0,0,0,.8)] backdrop-blur-3xl lg:left-0 lg:right-auto lg:w-[390px]"
    >

      <div className="px-3 pb-3 pt-2">

        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/30">
          Explore destinations
        </p>

        <p className="mt-1 text-xs text-white/25">
          Choose your preferred destination
        </p>

      </div>

      {locations.map((item) => (
        <motion.button
          key={item.name}
          type="button"
          whileHover={{
            x: 3,
          }}
          onClick={() =>
            onSelect(item)
          }
          className="group flex w-full items-center gap-3 rounded-[15px] px-3 py-3 text-left transition hover:bg-[#8F2039]/10"
        >

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.035] group-hover:border-[#A72A47]/30">
            <MapPin
              size={15}
              className="text-[#B84A67]"
            />
          </div>

          <div>

            <p className="text-sm text-white/65 group-hover:text-white">
              {item.name}
            </p>

            <p className="mt-0.5 text-[10px] text-white/25">
              {item.country}
            </p>

          </div>

        </motion.button>
      ))}

    </motion.div>
  );
}

/* =========================================================
   GUEST DROPDOWN
========================================================= */

function GuestDropdown({
  guests,
  updateGuests,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 10,
        scale: 0.97,
      }}
      transition={{
        duration: 0.2,
      }}
      className="absolute right-2 top-[calc(100%+12px)] z-[999] w-[290px] rounded-[22px] border border-white/10 bg-[#100A0D]/[0.98] p-4 shadow-[0_30px_90px_rgba(0,0,0,.8)] backdrop-blur-3xl lg:right-0"
    >

      <GuestRow
        title="Adults"
        subtitle="Age 13+"
        value={guests.adults}
        onMinus={() =>
          updateGuests("adults", -1)
        }
        onPlus={() =>
          updateGuests("adults", 1)
        }
      />

      <GuestRow
        title="Children"
        subtitle="Age 2–12"
        value={guests.children}
        onMinus={() =>
          updateGuests("children", -1)
        }
        onPlus={() =>
          updateGuests("children", 1)
        }
      />

    </motion.div>
  );
}

/* =========================================================
   GUEST ROW
========================================================= */

function GuestRow({
  title,
  subtitle,
  value,
  onMinus,
  onPlus,
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] py-4 last:border-0">

      <div>

        <p className="text-sm font-medium text-white/80">
          {title}
        </p>

        <p className="mt-1 text-[11px] text-white/30">
          {subtitle}
        </p>

      </div>

      <div className="flex items-center gap-3">

        <motion.button
          type="button"
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.88,
          }}
          onClick={onMinus}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-[#A72A47]/50 hover:bg-[#8F2039]/10 hover:text-white"
        >
          <Minus size={13} />
        </motion.button>

        <span className="w-4 text-center text-sm">
          {value}
        </span>

        <motion.button
          type="button"
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.88,
          }}
          onClick={onPlus}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-[#A72A47]/50 hover:bg-[#8F2039]/10 hover:text-white"
        >
          <Plus size={13} />
        </motion.button>

      </div>

    </div>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({
  number,
  label,
}) {
  return (
    <div>
      <p className="text-xl font-semibold sm:text-2xl">
        {number}
      </p>

      <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/30 sm:text-[9px]">
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   STAT DIVIDER
========================================================= */

function StatDivider() {
  return (
    <div className="h-9 w-px bg-white/10" />
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default Hero;