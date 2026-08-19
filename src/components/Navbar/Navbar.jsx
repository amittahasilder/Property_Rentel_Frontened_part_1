import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Globe2,
  UserRound,
  Home,
  LogOut,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function MagneticButton({ children, href, primary = false }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 300,
    damping: 20,
  });

  const springY = useSpring(y, {
    stiffness: 300,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    x.set(mouseX * 0.12);
    y.set(mouseY * 0.12);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={
        primary
          ? "group relative flex items-center gap-2 overflow-hidden rounded-full border border-[#E05A75]/30 bg-gradient-to-r from-[#8F2039] via-[#72172D] to-[#4A0D1C] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_35px_rgba(143,32,57,0.28)]"
          : "group flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-2.5 text-[13px] font-medium text-white/70 backdrop-blur-md transition-colors hover:border-[#A72A47]/40 hover:bg-[#8F2039]/10 hover:text-white"
      }
    >
      {primary && (
        <motion.span
          initial={{ x: "-120%" }}
          whileHover={{ x: "120%" }}
          transition={{ duration: 0.7 }}
          className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      )}

      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ================================
  // USER AUTH STATE
  // ================================
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = () => {
      const savedUser = localStorage.getItem("rentoraUser");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (error) {
          console.error("Invalid user data:", error);
          localStorage.removeItem("rentoraUser");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();

    // Listen for login/signup/logout changes
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  // ================================
  // LOGOUT
  // ================================
  const handleLogout = () => {
    localStorage.removeItem("rentoraUser");
    localStorage.removeItem("rentoraToken");

    setUser(null);
    setMenuOpen(false);

    navigate("/");
  };

  // ================================
  // CURSOR GLOW
  // ================================
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 25,
  });

  const handleNavbarMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  // ================================
  // USER NAME
  // ================================
  const getUserName = () => {
    if (!user) return "";

    return (
      user.name ||
      user.fullName ||
      user.username ||
      user.email?.split("@")[0] ||
      "User"
    );
  };

  return (
    <>
      <motion.header
        initial={{
          opacity: 0,
          y: -50,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav className="mx-auto max-w-[1400px]">

          <motion.div
            onMouseMove={handleNavbarMouseMove}
            className="group relative overflow-hidden rounded-[24px] border border-[#8F2941]/25 bg-[#090708]/70 shadow-[0_25px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
          >

            {/* CURSOR GLOW */}
            <motion.div
              style={{
                left: smoothX,
                top: smoothY,
              }}
              className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B52D4D]/10 blur-[70px]"
            />

            {/* TOP LINE */}
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C43A59]/80 to-transparent" />

            {/* AMBIENT GLOW */}
            <motion.div
              animate={{
                opacity: [0.15, 0.35, 0.15],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -left-24 -top-32 h-64 w-64 rounded-full bg-[#7C1730]/25 blur-[100px]"
            />

            <motion.div
              animate={{
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="pointer-events-none absolute -right-24 -top-32 h-64 w-64 rounded-full bg-[#C73759]/20 blur-[100px]"
            />

            {/* GLASS SHINE */}
            <motion.div
              animate={{
                x: ["-130%", "230%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatDelay: 5,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute top-0 h-full w-28 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.045] to-transparent"
            />

            <div className="relative flex h-[76px] items-center justify-between px-5 sm:px-7">

              {/* LOGO */}
              <Link
                to="/"
                className="group/logo flex items-center gap-3"
              >
                <motion.div
                  whileHover={{
                    rotate: -6,
                    scale: 1.08,
                    boxShadow: "0 0 40px rgba(181,45,77,0.45)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 15,
                  }}
                  className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] border border-[#A72A47]/40 bg-gradient-to-br from-[#861F39] via-[#4D1020] to-[#16060B]"
                >
                  <Home
                    size={18}
                    strokeWidth={1.7}
                    className="relative z-10 text-white"
                  />

                  <motion.div
                    animate={{
                      y: ["120%", "-120%"],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                    className="absolute left-0 right-0 h-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent"
                  />
                </motion.div>

                <div>
                  <h1 className="text-[21px] font-semibold tracking-[-0.04em] text-white">
                    Rentora
                  </h1>

                  <p className="mt-1 text-[7px] uppercase tracking-[0.35em] text-[#C23A58]/80">
                    Premium Living
                  </p>
                </div>
              </Link>

              {/* DESKTOP NAV */}
              <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.07] bg-black/25 p-1 md:flex">

                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{
                      opacity: 0,
                      y: -12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.2 + index * 0.08,
                      duration: 0.5,
                    }}
                  >
                    <Link
                      to={item.href}
                      className="group/nav relative block rounded-full px-5 py-2.5 text-[13px] font-medium text-white/50 transition-all duration-300 hover:bg-[#8F203B]/10 hover:text-white"
                    >
                      {item.name}

                      <span className="absolute inset-0 -z-10 rounded-full bg-[#B52D4D]/0 blur-md transition-all duration-300 group-hover/nav:bg-[#B52D4D]/10" />

                      <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7C1730] via-[#C43A59] to-[#E05A75] shadow-[0_0_14px_rgba(224,90,117,0.8)] transition-all duration-300 group-hover/nav:w-7" />
                    </Link>
                  </motion.div>
                ))}

              </div>

              {/* RIGHT SIDE */}
              <div className="hidden items-center gap-2 md:flex">

                {/* LANGUAGE */}
                <motion.button
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  whileTap={{
                    scale: 0.9,
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/45 transition hover:bg-[#8F203B]/10 hover:text-white"
                >
                  <Globe2 size={17} strokeWidth={1.7} />
                </motion.button>

                {/* ================================
                    LOGGED IN USER
                ================================= */}
                {user ? (
                  <div className="relative flex items-center gap-2">

                    {/* PROFILE */}
                    <Link
                      to="/profile"
                      className="group flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-2 transition hover:border-[#A72A47]/40 hover:bg-[#8F2039]/10"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#A83252] to-[#4A0D1C]">
                        <User size={15} />
                      </div>

                      <div className="hidden lg:block">
                        <p className="max-w-[110px] truncate text-xs font-medium text-white">
                          {getUserName()}
                        </p>

                        <p className="text-[9px] text-white/35">
                          Welcome back
                        </p>
                      </div>
                    </Link>

                    {/* LOGOUT */}
                    <motion.button
                      type="button"
                      onClick={handleLogout}
                      whileHover={{
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.035] text-white/45 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
                      title="Logout"
                    >
                      <LogOut size={16} />
                    </motion.button>

                  </div>
                ) : (
                  <>
                    {/* LOGIN */}
                    <MagneticButton href="/login">
                      <span className="flex items-center gap-2">
                        <UserRound size={15} />
                        Login
                      </span>
                    </MagneticButton>

                    {/* SIGNUP */}
                    <MagneticButton
                      href="/signup"
                      primary
                    >
                      <span className="flex items-center gap-2">
                        Sign Up
                        <ArrowUpRight size={15} />
                      </span>
                    </MagneticButton>
                  </>
                )}

              </div>

              {/* MOBILE MENU BUTTON */}
              <motion.button
                whileTap={{
                  scale: 0.88,
                }}
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8F2941]/30 bg-white/[0.035] text-white backdrop-blur-md md:hidden"
              >
                <AnimatePresence mode="wait">
                  {menuOpen ? (
                    <motion.div
                      key="close"
                      initial={{
                        rotate: -90,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: 90,
                        opacity: 0,
                      }}
                    >
                      <X size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{
                        rotate: 90,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: -90,
                        opacity: 0,
                      }}
                    >
                      <Menu size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

            </div>

            {/* MOBILE MENU */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-t border-white/[0.07] md:hidden"
                >
                  <div className="space-y-1 p-3">

                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-4 py-3 text-sm text-white/55 transition hover:bg-[#8F203B]/10 hover:text-white"
                      >
                        {item.name}
                      </Link>
                    ))}

                    <div className="my-2 h-px bg-white/[0.07]" />

                    {user ? (
                      <>
                        <Link
                          to="/profile"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-[#8F203B]/10 hover:text-white"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#A83252] to-[#4A0D1C]">
                            <User size={16} />
                          </div>

                          <div>
                            <p className="font-medium">
                              {getUserName()}
                            </p>

                            <p className="text-[10px] text-white/30">
                              My Profile
                            </p>
                          </div>
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-[#8F203B]/10 hover:text-white"
                        >
                          <UserRound size={16} />
                          Login
                        </Link>

                        <Link
                          to="/signup"
                          onClick={() => setMenuOpen(false)}
                          className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8F2039] to-[#4A0D1C] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C1730]/20"
                        >
                          Sign Up
                          <ArrowUpRight size={15} />
                        </Link>
                      </>
                    )}

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </nav>
      </motion.header>
    </>
  );
}

export default Navbar;