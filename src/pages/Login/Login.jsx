import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Home,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    // ================================
    // VALIDATION
    // ================================

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    // ================================
    // GET REGISTERED USER
    // ================================

    const savedUser = localStorage.getItem("rentoraUser");

    if (!savedUser) {
      setError("No account found. Please create an account first.");
      return;
    }

    let registeredUser;

    try {
      registeredUser = JSON.parse(savedUser);
    } catch (error) {
      localStorage.removeItem("rentoraUser");
      setError("Your account data is invalid. Please sign up again.");
      return;
    }

    // ================================
    // CHECK LOGIN
    // ================================

    if (
      registeredUser.email.toLowerCase() !==
      formData.email.toLowerCase()
    ) {
      setError("Email or password is incorrect.");
      return;
    }

    if (registeredUser.password !== formData.password) {
      setError("Email or password is incorrect.");
      return;
    }

    // ================================
    // LOGIN SUCCESS
    // ================================

    setLoading(true);

    // Save login token/status
    localStorage.setItem(
      "rentoraToken",
      "logged-in"
    );

    // Make sure user data remains available
    localStorage.setItem(
      "rentoraUser",
      JSON.stringify(registeredUser)
    );

    // Small delay for premium UX
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070506] px-5 py-28 text-white">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1],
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

      {/* =========================================
          LOGIN CONTAINER
      ========================================= */}

      <div className="relative mx-auto flex min-h-[70vh] max-w-md items-center justify-center">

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
          className="w-full"
        >

          <div className="rounded-[32px] border border-white/[0.08] bg-white/[0.035] p-7 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-2xl sm:p-9">

            {/* =====================================
                LOGO
            ===================================== */}

            <div className="mb-7">

              <div className="mb-5 inline-flex rounded-2xl border border-[#A72A47]/20 bg-[#73152E]/15 p-3">

                <Home
                  size={21}
                  className="text-[#D98A9E]"
                />

              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C34A68]">
                Welcome Back
              </p>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight">
                Sign in to Rentora
              </h1>

              <p className="mt-2 text-sm leading-6 text-white/35">
                Access your account and continue your premium
                property experience.
              </p>

            </div>

            {/* =====================================
                ERROR
            ===================================== */}

            {error && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mb-5 flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/5 px-4 py-3"
              >

                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0 text-red-300"
                />

                <p className="text-xs leading-5 text-red-300">
                  {error}
                </p>

              </motion.div>
            )}

            {/* =====================================
                FORM
            ===================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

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
                    className="w-full rounded-2xl border border-white/10 bg-black/20 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50 focus:bg-[#73152E]/5"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label className="text-xs font-medium text-white/50">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[10px] text-[#D98A9E] transition hover:text-white"
                  >
                    Forgot password?
                  </button>

                </div>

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
                    placeholder="Your password"
                    autoComplete="current-password"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50 focus:bg-[#73152E]/5"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 transition hover:text-white/70"
                  >

                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}

                  </button>

                </div>

              </div>

              {/* LOGIN BUTTON */}

              <motion.button
                whileHover={{
                  y: -2,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] py-4 text-sm font-semibold shadow-[0_15px_40px_rgba(130,30,60,.25)] transition hover:shadow-[0_18px_50px_rgba(168,50,82,.35)] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading
                  ? "Signing in..."
                  : "Sign in"}

                {!loading && (
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}

              </motion.button>

            </form>

            {/* =====================================
                SIGN UP
            ===================================== */}

            <p className="mt-7 text-center text-sm text-white/35">

              Don't have an account?

              <Link
                to="/signup"
                className="ml-2 font-medium text-[#D98A9E] transition hover:text-white"
              >
                Create account
              </Link>

            </p>

          </div>

        </motion.div>

      </div>

    </main>
  );
}

export default Login;