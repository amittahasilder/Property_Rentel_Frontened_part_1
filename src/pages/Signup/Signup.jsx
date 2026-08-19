import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Home,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // ==========================================
  // SIGNUP
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    // -------------------------------
    // VALIDATION
    // -------------------------------

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    // ==========================================
    // CREATE USER
    // ==========================================

    const user = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
    };

    // ==========================================
    // SAVE LOGGED-IN USER
    // Navbar uses this
    // ==========================================

    localStorage.setItem(
      "rentoraUser",
      JSON.stringify(user)
    );

    // ==========================================
    // SAVE ACCOUNT
    // Login will use this
    // ==========================================

    localStorage.setItem(
      "rentoraAccount",
      JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      })
    );

    // ==========================================
    // AUTH TOKEN
    // ==========================================

    localStorage.setItem(
      "rentoraToken",
      "rentora-authenticated"
    );

    // ==========================================
    // IMPORTANT
    // Tell Navbar that user logged in
    // ==========================================

    window.dispatchEvent(
      new Event("rentora-auth-change")
    );

    // ==========================================
    // GO HOME
    // ==========================================

    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070506] px-5 py-28 text-white">

      {/* ==========================================
          BACKGROUND GLOW
      ========================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-15%] top-[10%] h-[500px] w-[500px] rounded-full bg-[#7A1834]/30 blur-[150px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.16, 0.08],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-[#A72A47]/20 blur-[140px]"
        />

      </div>

      {/* ==========================================
          MAIN
      ========================================== */}

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">

        {/* ==========================================
            LEFT SIDE
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="hidden lg:block"
        >

          {/* LOGO */}

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A72A47]/30 bg-[#73152E]/20">

              <Home
                size={20}
                className="text-[#D98A9E]"
              />

            </div>

            <span className="text-sm font-medium tracking-wide">
              Rentora
            </span>

          </div>

          {/* LABEL */}

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
            Premium Property Rental
          </p>

          {/* HEADING */}

          <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] xl:text-6xl">

            Your next

            <span className="block bg-gradient-to-r from-white via-[#E7B0BC] to-[#A72A47] bg-clip-text text-transparent">
              beautiful stay
            </span>

            starts here.

          </h1>

          {/* DESCRIPTION */}

          <p className="mt-7 max-w-lg text-sm leading-7 text-white/40">
            Create your account and discover beautifully
            curated homes, luxury apartments and unforgettable
            spaces around the world.
          </p>

          {/* BENEFITS */}

          <div className="mt-8 space-y-4">

            {[
              "Discover premium properties",
              "Save your favorite places",
              "Book your next stay easily",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 text-sm text-white/60"
              >

                <CheckCircle2
                  size={17}
                  className="text-[#C34A68]"
                />

                {item}

              </div>

            ))}

          </div>

        </motion.div>

        {/* ==========================================
            SIGNUP CARD
        ========================================== */}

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
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mx-auto w-full max-w-md"
        >

          <div className="rounded-[32px] border border-white/[0.08] bg-white/[0.035] p-7 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-2xl sm:p-9">

            {/* ======================================
                HEADER
            ====================================== */}

            <div className="mb-8">

              <div className="mb-5 inline-flex rounded-2xl border border-[#A72A47]/20 bg-[#73152E]/15 p-3">

                <User
                  size={20}
                  className="text-[#D98A9E]"
                />

              </div>

              <h2 className="text-3xl font-semibold tracking-tight">
                Create account
              </h2>

              <p className="mt-2 text-sm text-white/35">
                Join our premium property community.
              </p>

            </div>

            {/* ======================================
                ERROR
            ====================================== */}

            {error && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mb-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-xs text-red-300"
              >
                {error}
              </motion.div>
            )}

            {/* ======================================
                FORM
            ====================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME */}

              <div>

                <label className="mb-2 block text-xs font-medium text-white/50">
                  Full name
                </label>

                <div className="relative">

                  <User
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    disabled={loading}
                    className="w-full rounded-2xl border border-white/10 bg-black/20 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50 focus:bg-[#73152E]/5 disabled:cursor-not-allowed disabled:opacity-50"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-xs font-medium text-white/50">
                  Email address
                </label>

                <div className="relative">

                  <Mail
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    disabled={loading}
                    className="w-full rounded-2xl border border-white/10 bg-black/20 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50 focus:bg-[#73152E]/5 disabled:cursor-not-allowed disabled:opacity-50"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="mb-2 block text-xs font-medium text-white/50">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25"
                  />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    autoComplete="new-password"
                    disabled={loading}
                    className="w-full rounded-2xl border border-white/10 bg-black/20 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50 focus:bg-[#73152E]/5 disabled:cursor-not-allowed disabled:opacity-50"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 transition hover:text-white/70 disabled:cursor-not-allowed"
                  >

                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}

                  </button>

                </div>

              </div>

              {/* SUBMIT */}

              <motion.button
                whileHover={
                  !loading
                    ? { y: -2 }
                    : {}
                }
                whileTap={
                  !loading
                    ? { scale: 0.98 }
                    : {}
                }
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] py-4 text-sm font-semibold shadow-[0_15px_40px_rgba(130,30,60,.25)] transition hover:shadow-[0_18px_50px_rgba(168,50,82,.35)] disabled:cursor-not-allowed disabled:opacity-70"
              >

                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                    Creating account...
                  </>
                ) : (
                  <>
                    Create account

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}

              </motion.button>

            </form>

            {/* ======================================
                LOGIN LINK
            ====================================== */}

            <p className="mt-7 text-center text-sm text-white/35">

              Already have an account?

              <Link
                to="/login"
                className="ml-2 font-medium text-[#D98A9E] transition hover:text-white"
              >
                Sign in
              </Link>

            </p>

          </div>

        </motion.div>

      </div>

    </main>
  );
}

export default Signup;