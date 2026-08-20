import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

import {
  ArrowUpRight,
  Check,
  Heart,
  Home,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

import { useEffect } from "react";

/* =========================================================
   VALUES
========================================================= */

const values = [
  {
    icon: ShieldCheck,
    title: "Trusted Stays",
    description:
      "Every property is carefully selected to give guests a comfortable and reliable stay.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description:
      "From beautiful interiors to thoughtful details, we focus on making every stay special.",
  },
  {
    icon: Users,
    title: "Guest First",
    description:
      "Our platform is designed around simple discovery, transparent pricing and better experiences.",
  },
  {
    icon: Heart,
    title: "Beautiful Places",
    description:
      "Discover homes, villas and apartments that feel more personal than a typical hotel stay.",
  },
];

/* =========================================================
   BENEFITS
========================================================= */

const benefits = [
  "Curated premium properties",
  "Transparent pricing",
  "Secure booking experience",
  "Verified property information",
  "Comfortable stays for every journey",
];

/* =========================================================
   ABOUT PAGE
========================================================= */

function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070506] text-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative px-5 pb-24 pt-36 sm:px-8 lg:pt-44">

        {/* Background */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          {/* Left Glow */}

          <motion.div
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.10, 0.22, 0.10],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-40 top-10 h-[500px] w-[500px]
            rounded-full bg-[#8F2039]/30 blur-[150px]"
          />

          {/* Right Glow */}

          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.07, 0.17, 0.07],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-40 top-40 h-[550px] w-[550px]
            rounded-full bg-[#B73555]/20 blur-[160px]"
          />

          {/* Grid */}

          <div
            className="absolute inset-0 opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
            [background-size:80px_80px]"
          />

          {/* Vignette */}

          <div
            className="absolute inset-0
            bg-[radial-gradient(circle_at_center,transparent_15%,#070506_100%)]"
          />
        </div>

        <div className="relative mx-auto max-w-7xl">

          {/* =================================================
              HERO CONTENT
          ================================================= */}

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
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mx-auto max-w-4xl text-center"
          >

            {/* Badge */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.85,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.15,
                duration: 0.7,
              }}
              className="mb-7 inline-flex items-center gap-2
              rounded-full border border-[#A72A47]/30
              bg-[#7B1730]/10 px-4 py-2 backdrop-blur-xl"
            >

              <motion.span
                animate={{
                  scale: [1, 1.6, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="h-1.5 w-1.5 rounded-full
                bg-[#D65370] shadow-[0_0_15px_#D65370]"
              />

              <Sparkles
                size={13}
                className="text-[#D65370]"
              />

              <span
                className="text-[9px] font-semibold uppercase
                tracking-[0.28em] text-[#D65370]"
              >
                About Rentora
              </span>

            </motion.div>

            {/* Heading */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
                duration: 0.9,
              }}
              className="text-5xl font-semibold leading-[0.95]
              tracking-[-0.06em] sm:text-6xl lg:text-[78px]"
            >
              More than a place to stay.
              <br />

              <motion.span
                animate={{
                  opacity: [0.78, 1, 0.78],
                  scale: [1, 1.015, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block bg-gradient-to-r
                from-white via-[#E9B5C1] to-[#B52D4D]
                bg-clip-text text-transparent"
              >
                A place to belong.
              </motion.span>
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
                duration: 0.8,
              }}
              className="mx-auto mt-7 max-w-2xl
              text-sm leading-7 text-white/45 sm:text-base"
            >
              Rentora is a premium property rental platform built to
              help people discover beautiful homes, apartments and
              unforgettable stays around the world.
            </motion.p>

          </motion.div>

          {/* =================================================
              IMAGE + STORY
          ================================================= */}

          <div className="mt-20 grid items-center gap-10
          lg:grid-cols-[1.05fr_0.95fr]">

            {/* IMAGE */}

            <motion.div
              initial={{
                opacity: 0,
                x: -45,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
            >

              {/* Glow */}

              <motion.div
                animate={{
                  opacity: [0.15, 0.35, 0.15],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-8 rounded-[45px]
                bg-[#8F2039]/15 blur-[70px]"
              />

              {/* Image */}

              <div
                className="group relative h-[420px] overflow-hidden
                rounded-[35px] border border-white/10 bg-[#111]
                shadow-[0_40px_120px_rgba(0,0,0,.7)]
                sm:h-[520px]"
              >

                <motion.img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
                  alt="Luxury Rentora property"
                  animate={{
                    scale: [1, 1.035, 1],
                  }}
                  whileHover={{
                    scale: 1.06,
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full object-cover"
                />

                {/* Overlay */}

                <div
                  className="absolute inset-0
                  bg-gradient-to-t from-black/90
                  via-black/10 to-transparent"
                />

                {/* Philosophy Card */}

                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-6 left-6 right-6
                  rounded-2xl border border-white/10
                  bg-black/45 p-5 backdrop-blur-2xl"
                >

                  <div className="flex items-center gap-3">

                    <motion.div
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                      className="flex h-11 w-11 items-center
                      justify-center rounded-xl bg-[#8F2039]/30"
                    >
                      <Home
                        size={18}
                        className="text-[#E16A85]"
                      />
                    </motion.div>

                    <div>

                      <p
                        className="text-[9px] uppercase
                        tracking-[0.2em] text-white/35"
                      >
                        Our philosophy
                      </p>

                      <p className="mt-1 text-sm font-medium">
                        Beautiful spaces. Better memories.
                      </p>

                    </div>

                  </div>

                </motion.div>

              </div>

            </motion.div>

            {/* STORY */}

            <motion.div
              initial={{
                opacity: 0,
                x: 45,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            >

              <p
                className="text-[9px] font-semibold uppercase
                tracking-[0.3em] text-[#D65370]"
              >
                Who we are
              </p>

              <h2
                className="mt-4 text-3xl font-semibold
                tracking-[-0.04em] sm:text-4xl"
              >
                We make finding the right stay feel effortless.
              </h2>

              <p
                className="mt-6 text-sm leading-7 text-white/45"
              >
                Finding a beautiful place should not feel complicated.
                Rentora brings carefully selected properties into one
                elegant experience so you can spend less time searching
                and more time enjoying your journey.
              </p>

              <p
                className="mt-5 text-sm leading-7 text-white/45"
              >
                Whether you are planning a weekend escape, a family
                vacation or a longer stay, Rentora helps you discover
                spaces that match the way you want to live.
              </p>

              {/* Benefits */}

              <div className="mt-8 space-y-3">

                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.5,
                    }}
                    whileHover={{
                      x: 5,
                    }}
                    className="group flex items-center gap-3"
                  >

                    <motion.div
                      whileHover={{
                        scale: 1.15,
                      }}
                      className="flex h-6 w-6 shrink-0
                      items-center justify-center
                      rounded-full bg-[#8F2039]/20"
                    >
                      <Check
                        size={13}
                        className="text-[#D65370]"
                      />
                    </motion.div>

                    <span
                      className="text-sm text-white/65
                      transition group-hover:text-white/85"
                    >
                      {benefit}
                    </span>

                  </motion.div>
                ))}

              </div>

              {/* Button */}

              <motion.a
                href="/properties"
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="group mt-9 inline-flex items-center
                gap-2 rounded-full bg-gradient-to-r
                from-[#A52B48] to-[#571224] px-6 py-3.5
                text-sm font-semibold
                shadow-[0_15px_50px_rgba(143,32,57,.25)]"
              >
                Explore Properties

                <ArrowUpRight
                  size={17}
                  className="transition duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1"
                />
              </motion.a>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          STATS
      ===================================================== */}

      <section
        className="relative border-y border-white/[0.06]
        bg-white/[0.015] px-5 py-16 sm:px-8"
      >

        {/* Stats Glow */}

        <motion.div
          animate={{
            opacity: [0.05, 0.12, 0.05],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-1/2
          top-1/2 h-48 w-[500px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#8F2039] blur-[120px]"
        />

        <div
          className="relative mx-auto grid max-w-6xl
          grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4"
        >

          {/* 2,500+ */}

          <Stat
            number="2500"
            range={120}
            suffix="+"
            label="Premium Properties"
          />

          {/* 98% */}

          <Stat
            number="98"
            range={1}
            suffix="%"
            label="Happy Guests"
          />

          {/* 4.9 */}

          <Stat
            number="4.9"
            range={0.1}
            decimals={1}
            label="Average Rating"
          />

          {/* 35+ */}

          <Stat
            number="35"
            range={2}
            suffix="+"
            label="Destinations"
          />

        </div>

      </section>

      {/* =====================================================
          VALUES
      ===================================================== */}

      <section className="relative px-5 py-24 sm:px-8">

        <div className="mx-auto max-w-7xl">

          {/* Heading */}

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
              amount: 0.3,
            }}
            transition={{
              duration: 0.8,
            }}
            className="max-w-2xl"
          >

            <p
              className="text-[9px] font-semibold uppercase
              tracking-[0.3em] text-[#D65370]"
            >
              What matters to us
            </p>

            <h2
              className="mt-4 text-4xl font-semibold
              tracking-[-0.05em] sm:text-5xl"
            >
              Built around the experience.
            </h2>

            <p
              className="mt-5 text-sm leading-7 text-white/40"
            >
              Everything we build is focused on making property
              discovery and booking simple, beautiful and trustworthy.
            </p>

          </motion.div>

          {/* Cards */}

          <div
            className="mt-14 grid gap-4
            sm:grid-cols-2 lg:grid-cols-4"
          >

            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 35,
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
                    delay: index * 0.1,
                    duration: 0.7,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.025,
                  }}
                  className="group relative overflow-hidden
                  rounded-[28px] border border-white/[0.08]
                  bg-white/[0.025] p-7 backdrop-blur-xl
                  shadow-[0_20px_80px_rgba(0,0,0,.35)]
                  transition-all duration-500
                  hover:border-[#A72A47]/40
                  hover:bg-[#8F2039]/[0.08]
                  hover:shadow-[0_25px_90px_rgba(143,32,57,.15)]"
                >

                  {/* Card Glow */}

                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.05, 0.12, 0.05],
                    }}
                    transition={{
                      duration: 5,
                      delay: index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute
                    -right-16 -top-16 h-40 w-40
                    rounded-full bg-[#A52B48] blur-[60px]"
                  />

                  {/* Icon */}

                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      rotate: [0, 2, -2, 0],
                    }}
                    transition={{
                      duration: 4,
                      delay: index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex h-12 w-12
                    items-center justify-center rounded-2xl
                    border border-[#A72A47]/20
                    bg-[#8F2039]/10"
                  >
                    <Icon
                      size={19}
                      className="text-[#D65370]
                      transition duration-300
                      group-hover:scale-110"
                    />
                  </motion.div>

                  {/* Title */}

                  <h3 className="relative mt-6 text-lg font-semibold">
                    {item.title}
                  </h3>

                  {/* Description */}

                  <p
                    className="relative mt-3 text-sm leading-6
                    text-white/35 transition
                    group-hover:text-white/50"
                  >
                    {item.description}
                  </p>

                  {/* Line */}

                  <motion.div
                    animate={{
                      width: ["15%", "40%", "15%"],
                      opacity: [0.15, 0.45, 0.15],
                    }}
                    transition={{
                      duration: 4,
                      delay: index * 0.4,
                      repeat: Infinity,
                    }}
                    className="mt-6 h-[1px]
                    bg-gradient-to-r
                    from-[#D65370] to-transparent"
                  />

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 pb-24 sm:px-8">

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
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
          animate={{
            boxShadow: [
              "0 0 0 rgba(165,43,72,0)",
              "0 0 70px rgba(165,43,72,0.12)",
              "0 0 0 rgba(165,43,72,0)",
            ],
          }}
          className="relative mx-auto max-w-6xl overflow-hidden
          rounded-[35px] border border-[#A72A47]/20
          bg-gradient-to-br from-[#4D0E1D]/60
          via-[#12090D] to-[#090608]
          p-8 text-center sm:p-14"
        >

          {/* Glow */}

          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-1/2
            top-0 h-40 w-96 -translate-x-1/2
            rounded-full bg-[#A52B48]/20 blur-[90px]"
          />

          <div className="relative">

            {/* Star */}

            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Star
                size={22}
                className="mx-auto text-[#D65370]"
                fill="currentColor"
              />
            </motion.div>

            <h2
              className="mt-5 text-3xl font-semibold
              tracking-[-0.04em] sm:text-5xl"
            >
              Your next stay is waiting.
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl
              text-sm leading-7 text-white/40"
            >
              Explore unique properties and find a space that
              feels exactly right for your next journey.
            </p>

            {/* CTA */}

            <motion.a
              href="/properties"
              whileHover={{
                scale: 1.05,
                y: -4,
                boxShadow:
                  "0 20px 60px rgba(183,53,85,.35)",
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group mt-8 inline-flex items-center
              gap-2 rounded-full
              bg-gradient-to-r from-[#B73555] to-[#68152B]
              px-7 py-4 text-sm font-semibold
              shadow-[0_15px_50px_rgba(143,32,57,.3)]"
            >
              Start Exploring

              <ArrowUpRight
                size={17}
                className="transition duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1"
              />
            </motion.a>

          </div>

        </motion.div>

      </section>

    </main>
  );
}

/* =========================================================
   PREMIUM AUTO LOOP STAT
========================================================= */

function Stat({
  number,
  label,
  suffix = "",
  decimals = 0,
  range = 0,
}) {
  const baseValue = Number(number);

  const count = useMotionValue(baseValue);

  const displayValue = useTransform(
    count,
    (latest) => {
      if (decimals > 0) {
        return latest.toFixed(decimals);
      }

      return Math.round(latest).toLocaleString();
    }
  );

  /* =======================================================
     INFINITE NUMBER ANIMATION

     Example:

     2500
       ↓
     2620
       ↓
     2380
       ↓
     2572
       ↓
     2452
       ↓
     2500
       ↻
  ======================================================= */

  useEffect(() => {
    const controls = animate(
      count,
      [
        baseValue,
        baseValue + range,
        baseValue - range,
        baseValue + range * 0.6,
        baseValue - range * 0.4,
        baseValue,
      ],
      {
        duration: 5,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }
    );

    return controls.stop;
  }, [count, baseValue, range]);

  const isRating = label === "Average Rating";

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.5,
      }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -7,
        scale: 1.04,
      }}
      className="group relative text-center"
    >

      {/* Number Glow */}

      <motion.div
        animate={{
          opacity: [0.08, 0.2, 0.08],
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2
        top-1/2 h-20 w-32
        -translate-x-1/2 -translate-y-1/2
        rounded-full bg-[#A52B48]/25 blur-3xl"
      />

      {/* Number */}

      <motion.div
        animate={{
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <p
          className="bg-gradient-to-b from-white
          via-white to-[#D65370]
          bg-clip-text text-4xl font-semibold
          tracking-[-0.05em] text-transparent sm:text-5xl"
        >
          <motion.span>
            {displayValue}
          </motion.span>

          {suffix}
        </p>
      </motion.div>

      {/* Rating Stars */}

      {isRating && (
        <motion.div
          className="relative mt-3 flex justify-center gap-1"
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.div
              key={star}
              animate={{
                opacity: [0.35, 1, 0.35],
                scale: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 1.8,
                delay: star * 0.12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Star
                size={11}
                className="text-[#D65370]"
                fill="currentColor"
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Label */}

      <motion.p
        animate={{
          opacity: [0.3, 0.55, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative mt-3 text-[9px]
        uppercase tracking-[0.25em] text-white/40"
      >
        {label}
      </motion.p>

      {/* Bottom Line */}

      <motion.div
        animate={{
          width: ["20%", "45%", "20%"],
          opacity: [0.15, 0.5, 0.15],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="mx-auto mt-4 h-[1px]
        bg-gradient-to-r from-transparent
        via-[#D65370] to-transparent"
      />

    </motion.div>
  );
}

export default About;