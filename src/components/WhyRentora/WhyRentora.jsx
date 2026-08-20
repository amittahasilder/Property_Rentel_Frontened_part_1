import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Heart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const reasons = [
  {
    id: "01",
    icon: ShieldCheck,
    title: "Trusted Properties",
    description:
      "Every property is carefully selected so you can book with confidence and enjoy a comfortable stay.",
  },
  {
    id: "02",
    icon: Sparkles,
    title: "Premium Experience",
    description:
      "Discover beautifully designed homes, villas and apartments created for modern travelers.",
  },
  {
    id: "03",
    icon: Heart,
    title: "Guest First",
    description:
      "From discovery to booking, Rentora is designed around your comfort, convenience and experience.",
  },
  {
    id: "04",
    icon: LockKeyhole,
    title: "Secure Booking",
    description:
      "Enjoy a transparent and reliable booking experience with clear property information and pricing.",
  },
];

const floatingWords = [
  "Comfort",
  "Luxury",
  "Trust",
  "Experience",
  "Freedom",
];

function WhyRentora() {
  return (
    <section className="relative overflow-hidden bg-[#070506] px-5 py-24 text-white sm:px-8 lg:py-32">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Left glow */}

        <motion.div
          animate={{
            x: [-40, 50, -40],
            y: [0, 40, 0],
            scale: [1, 1.15, 1],
            opacity: [0.08, 0.18, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#8F2039] blur-[150px]"
        />

        {/* Right glow */}

        <motion.div
          animate={{
            x: [40, -50, 40],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
            opacity: [0.06, 0.16, 0.06],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-32 h-[500px] w-[500px] rounded-full bg-[#B73555] blur-[160px]"
        />

        {/* Center glow */}

        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.02, 0.08, 0.02],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8F2039] blur-[180px]"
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

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#070506_90%)]" />
      </div>

      {/* =====================================================
          FLOATING WORDS
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        {floatingWords.map((word, index) => (
          <motion.span
            key={word}
            animate={{
              y: [-15, 15, -15],
              opacity: [0.025, 0.07, 0.025],
              rotate: [-3, 3, -3],
            }}
            transition={{
              duration: 6 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
            className="absolute text-5xl font-semibold tracking-[-0.05em] text-white"
            style={{
              left: `${8 + index * 20}%`,
              top: `${12 + (index % 3) * 27}%`,
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative mx-auto max-w-7xl">
        {/* =================================================
            HEADER
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Badge */}

          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A72A47]/30 bg-[#7B1730]/10 px-4 py-2 backdrop-blur-xl"
          >
            <motion.span
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1.5 rounded-full bg-[#D65370] shadow-[0_0_15px_#D65370]"
            />

            <Sparkles
              size={13}
              className="text-[#D65370]"
            />

            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D65370]">
              Why Rentora
            </span>
          </motion.div>

          {/* Heading */}

          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            Why travelers choose{" "}
            <span className="bg-gradient-to-r from-white via-[#E9B5C1] to-[#B73555] bg-clip-text text-transparent">
              Rentora.
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
            We believe finding a place to stay should feel as
            exciting as the journey itself. Rentora combines
            beautiful spaces, trusted information and a premium
            experience in one place.
          </p>
        </motion.div>

        {/* =================================================
            FEATURE CARDS
        ================================================= */}

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.025] p-7 backdrop-blur-xl transition-all duration-500 hover:border-[#A72A47]/40 hover:bg-[#8F2039]/[0.07] hover:shadow-[0_30px_90px_rgba(143,32,57,.18)]"
              >
                {/* Card glow */}

                <motion.div
                  animate={{
                    scale: [1, 1.25, 1],
                    opacity: [0.02, 0.1, 0.02],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    delay: index * 0.6,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#A52B48] blur-[65px]"
                />

                {/* Top */}

                <div className="relative flex items-center justify-between">
                  {/* Icon */}

                  <motion.div
                    whileHover={{
                      scale: 1.1,
                      rotate: 6,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A72A47]/20 bg-[#8F2039]/10"
                  >
                    <Icon
                      size={20}
                      className="text-[#D65370]"
                    />
                  </motion.div>

                  {/* Number */}

                  <span className="text-[10px] font-semibold tracking-[0.2em] text-white/20">
                    {item.id}
                  </span>
                </div>

                {/* Title */}

                <h3 className="relative mt-7 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>

                {/* Description */}

                <p className="relative mt-3 text-sm leading-6 text-white/35 transition duration-500 group-hover:text-white/50">
                  {item.description}
                </p>

                {/* Arrow */}

                <motion.div
                  whileHover={{
                    x: 5,
                    y: -5,
                  }}
                  className="relative mt-7 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/30 transition duration-300 group-hover:border-[#A72A47]/40 group-hover:text-[#D65370]"
                >
                  <ArrowUpRight size={15} />
                </motion.div>

                {/* Animated bottom line */}

                <motion.div
                  animate={{
                    width: ["15%", "55%", "15%"],
                    opacity: [0.15, 0.55, 0.15],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.35,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-[#D65370] to-transparent"
                />
              </motion.div>
            );
          })}
        </div>

        {/* =================================================
            TRUST STRIP
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="mx-auto mt-16 flex max-w-3xl flex-col items-center justify-center gap-4 rounded-[24px] border border-white/[0.07] bg-white/[0.02] px-6 py-5 text-center backdrop-blur-xl sm:flex-row sm:text-left"
        >
          {/* Stars */}

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.div
                key={star}
                animate={{
                  scale: [1, 1.12, 1],
                  opacity: [0.65, 1, 0.65],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: star * 0.15,
                }}
              >
                <Star
                  size={14}
                  fill="currentColor"
                  className="text-[#D65370]"
                />
              </motion.div>
            ))}
          </div>

          <div className="hidden h-5 w-px bg-white/10 sm:block" />

          <p className="text-xs text-white/40">
            Loved by travelers who expect more from every stay.
          </p>
        </motion.div>

        {/* =================================================
            FINAL MESSAGE
        ================================================= */}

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
          transition={{
            duration: 0.8,
          }}
          className="mx-auto mt-20 max-w-3xl text-center"
        >
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D65370]">
            The Rentora Difference
          </p>

          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
            Beautiful places.
            <br />
            <span className="text-white/45">
              Meaningful experiences.
            </span>
          </h3>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/30">
            Whether it is a weekend escape, a family vacation or
            a long-term stay, Rentora helps you find a space that
            feels right.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyRentora;