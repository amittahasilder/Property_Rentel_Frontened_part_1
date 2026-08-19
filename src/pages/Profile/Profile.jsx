import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Mail,
  CalendarDays,
  Heart,
  Home,
  LogOut,
  Settings,
  ShieldCheck,
  ChevronRight,
  Edit3,
  MapPin,
  Sparkles,
  Bookmark,
  X,
  Check,
} from "lucide-react";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  const [editData, setEditData] = useState({
    name: "",
    email: "",
  });

  // ==========================================
  // LOAD USER
  // ==========================================

  useEffect(() => {
    const savedUser = localStorage.getItem("rentoraUser");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);

      setEditData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
      });
    } catch (error) {
      console.error("Invalid user data:", error);

      localStorage.removeItem("rentoraUser");
      localStorage.removeItem("rentoraToken");

      navigate("/login");
    }
  }, [navigate]);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("rentoraUser");
    localStorage.removeItem("rentoraToken");

    setUser(null);

    navigate("/");
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const handleEditOpen = () => {
    setEditData({
      name: user.name || "",
      email: user.email || "",
    });

    setShowEdit(true);
  };

  // ==========================================
  // EDIT INPUT
  // ==========================================

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  const handleSaveProfile = (e) => {
    e.preventDefault();

    if (!editData.name.trim()) {
      return;
    }

    const updatedUser = {
      ...user,
      name: editData.name.trim(),
      email: editData.email.trim(),
    };

    localStorage.setItem(
      "rentoraUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setShowEdit(false);

    /*
      Notify other components/tabs.
      Navbar can detect this event if needed.
    */
    window.dispatchEvent(new Event("rentoraUserUpdated"));
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070506] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#C34A68]" />

          <p className="mt-4 text-sm text-white/40">
            Loading profile...
          </p>
        </div>
      </main>
    );
  }

  // ==========================================
  // USER DATA
  // ==========================================

  const userName =
    user.name ||
    user.fullName ||
    user.username ||
    user.email?.split("@")[0] ||
    "User";

  const userEmail =
    user.email || "No email available";

  const memberSince =
    user.createdAt
      ? new Date(user.createdAt).getFullYear()
      : "2026";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070506] px-5 pb-20 pt-32 text-white md:px-8">

      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.12, 1],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-[550px] w-[550px] rounded-full bg-[#7A1834]/30 blur-[150px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.18, 0.08],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#A72A47]/25 blur-[150px]"
        />

      </div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative mx-auto max-w-6xl">

        {/* BACK */}

        <motion.div
          initial={{
            opacity: 0,
            x: -20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
        >
          <Link
            to="/"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-white"
          >
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Back to home
          </Link>
        </motion.div>

        {/* =================================================
            PROFILE HERO
        ================================================== */}

        <motion.section
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.035] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:p-9"
        >

          {/* TOP LINE */}

          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C43A59] to-transparent" />

          {/* GLOW */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[#A72A47]/10 blur-[90px]" />

          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

            {/* USER */}

            <div className="flex items-center gap-5">

              {/* AVATAR */}

              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotate: -2,
                }}
                className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[28px] border border-[#C34A68]/30 bg-gradient-to-br from-[#A83252] via-[#64182E] to-[#250812] shadow-[0_15px_50px_rgba(168,50,82,0.25)]"
              >

                <User
                  size={38}
                  strokeWidth={1.5}
                />

                <div className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#0c0809] bg-[#C34A68]">
                  <ShieldCheck size={13} />
                </div>

              </motion.div>

              {/* USER INFO */}

              <div>

                <div className="mb-2 flex items-center gap-2">

                  <span className="rounded-full border border-[#C34A68]/20 bg-[#A72A47]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5A4B4]">
                    Premium Member
                  </span>

                </div>

                <h1 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  {userName}
                </h1>

                <div className="mt-2 flex items-center gap-2 text-sm text-white/40">
                  <Mail size={14} />
                  {userEmail}
                </div>

              </div>

            </div>

            {/* EDIT */}

            <motion.button
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={handleEditOpen}
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-medium text-white/70 transition hover:border-[#A72A47]/40 hover:bg-[#A72A47]/10 hover:text-white"
            >
              <Edit3 size={15} />

              Edit Profile
            </motion.button>

          </div>

        </motion.section>

        {/* =================================================
            STATS
        ================================================== */}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={<CalendarDays size={18} />}
            label="Member since"
            value={memberSince}
          />

          <StatCard
            icon={<Home size={18} />}
            label="Bookings"
            value="0"
          />

          <StatCard
            icon={<Heart size={18} />}
            label="Saved"
            value="0"
          />

          <StatCard
            icon={<Bookmark size={18} />}
            label="Reviews"
            value="0"
          />

        </div>

        {/* =================================================
            MAIN GRID
        ================================================== */}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">

          {/* LEFT */}

          <div className="space-y-6">

            {/* ACCOUNT */}

            <motion.section
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
              }}
              className="rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-2xl md:p-8"
            >

              <SectionHeader
                icon={<User size={17} />}
                title="Account information"
                description="Your personal account details"
              />

              <div className="mt-7 grid gap-4 md:grid-cols-2">

                <InfoBox
                  icon={<User size={17} />}
                  label="Full name"
                  value={userName}
                />

                <InfoBox
                  icon={<Mail size={17} />}
                  label="Email address"
                  value={userEmail}
                />

                <InfoBox
                  icon={<ShieldCheck size={17} />}
                  label="Account status"
                  value="Active"
                />

                <InfoBox
                  icon={<CalendarDays size={17} />}
                  label="Membership"
                  value="Premium Member"
                />

              </div>

            </motion.section>

            {/* ACTIVITY */}

            <motion.section
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
              }}
              className="rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-2xl md:p-8"
            >

              <SectionHeader
                icon={<Sparkles size={17} />}
                title="My activity"
                description="Manage your Rentora experience"
              />

              <div className="mt-6 space-y-3">

                <ProfileAction
                  icon={<Home size={18} />}
                  title="My bookings"
                  description="View and manage your reservations"
                  onClick={() => navigate("/bookings")}
                />

                <ProfileAction
                  icon={<Heart size={18} />}
                  title="Saved properties"
                  description="Your favorite homes and apartments"
                  onClick={() => navigate("/saved")}
                />

                <ProfileAction
                  icon={<Settings size={18} />}
                  title="Account settings"
                  description="Manage your account preferences"
                  onClick={handleEditOpen}
                />

              </div>

            </motion.section>

          </div>

          {/* =================================================
              RIGHT
          ================================================== */}

          <aside className="space-y-6">

            {/* EXPLORE */}

            <motion.section
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.035] backdrop-blur-2xl"
            >

              <div className="relative overflow-hidden bg-gradient-to-br from-[#7C1730]/50 to-[#250812]/50 p-7">

                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#D94D70]/15 blur-[70px]" />

                <div className="relative">

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <MapPin size={21} />
                  </div>

                  <h3 className="text-xl font-semibold">
                    Find your next stay
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/45">
                    Discover beautiful homes, luxury apartments and unique spaces.
                  </p>

                  <Link
                    to="/properties"
                    className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-sm font-semibold text-[#270812] transition hover:-translate-y-0.5"
                  >
                    Explore properties

                    <ChevronRight size={16} />
                  </Link>

                </div>

              </div>

            </motion.section>

            {/* SECURITY */}

            <motion.section
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.3,
              }}
              className="rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-6 backdrop-blur-2xl"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/10 bg-emerald-400/5">

                  <ShieldCheck
                    size={19}
                    className="text-emerald-300"
                  />

                </div>

                <div>

                  <h3 className="text-sm font-semibold">
                    Account secured
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-white/35">
                    Your account is currently active and protected.
                  </p>

                </div>

              </div>

            </motion.section>

            {/* LOGOUT */}

            <motion.button
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={handleLogout}
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-400/15 bg-red-400/5 py-4 text-sm font-medium text-red-300 transition hover:border-red-400/25 hover:bg-red-400/10"
            >

              <LogOut size={16} />

              Sign out

            </motion.button>

          </aside>

        </div>

      </div>

      {/* =====================================================
          EDIT PROFILE MODAL
      ====================================================== */}

      {showEdit && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-5 backdrop-blur-md">

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="relative w-full max-w-md rounded-[30px] border border-white/10 bg-[#10090C] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
          >

            {/* CLOSE */}

            <button
              type="button"
              onClick={() => setShowEdit(false)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-white/40 transition hover:text-white"
            >
              <X size={17} />
            </button>

            {/* HEADER */}

            <div className="mb-7">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A72A47]/20 bg-[#A72A47]/10">
                <Edit3
                  size={18}
                  className="text-[#D98A9E]"
                />
              </div>

              <h2 className="text-2xl font-semibold">
                Edit profile
              </h2>

              <p className="mt-2 text-sm text-white/35">
                Update your Rentora account information.
              </p>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSaveProfile}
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
                    value={editData.name}
                    onChange={handleEditChange}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50"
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
                    value={editData.email}
                    onChange={handleEditChange}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#A72A47]/50"
                  />

                </div>

              </div>

              {/* ACTIONS */}

              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="flex-1 rounded-2xl border border-white/10 bg-white/[0.035] py-3.5 text-sm font-medium text-white/60 transition hover:bg-white/[0.06] hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7A1E3B]/20 transition hover:-translate-y-0.5"
                >
                  <Check size={16} />

                  Save changes
                </button>

              </div>

            </form>

          </motion.div>

        </div>
      )}

    </main>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  label,
  value,
}) {
  return (
    <motion.div
      whileHover={{
        y: -3,
      }}
      className="rounded-[24px] border border-white/[0.08] bg-white/[0.035] p-5 backdrop-blur-xl transition hover:border-[#A72A47]/20"
    >

      <div className="flex items-center justify-between">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A72A47]/20 bg-[#A72A47]/10 text-[#D98A9E]">
          {icon}
        </div>

        <span className="text-2xl font-semibold">
          {value}
        </span>

      </div>

      <p className="mt-4 text-xs text-white/35">
        {label}
      </p>

    </motion.div>
  );
}

/* =========================================================
   SECTION HEADER
========================================================= */

function SectionHeader({
  icon,
  title,
  description,
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A72A47]/20 bg-[#A72A47]/10 text-[#D98A9E]">
        {icon}
      </div>

      <div>

        <h2 className="text-lg font-semibold">
          {title}
        </h2>

        <p className="mt-1 text-xs text-white/30">
          {description}
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   INFO BOX
========================================================= */

function InfoBox({
  icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">

      <div className="flex items-center gap-2 text-white/30">

        {icon}

        <span className="text-[10px] uppercase tracking-[0.16em]">
          {label}
        </span>

      </div>

      <p className="mt-3 truncate text-sm font-medium text-white/80">
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   PROFILE ACTION
========================================================= */

function ProfileAction({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-white/[0.06] bg-black/20 p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#A72A47]/25 hover:bg-[#A72A47]/5"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-white/50 transition group-hover:border-[#A72A47]/30 group-hover:text-[#D98A9E]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-sm font-medium text-white/80 transition group-hover:text-white">
          {title}
        </p>

        <p className="mt-1 truncate text-xs text-white/30">
          {description}
        </p>

      </div>

      <ChevronRight
        size={17}
        className="shrink-0 text-white/20 transition group-hover:translate-x-1 group-hover:text-[#D98A9E]"
      />

    </button>
  );
}

export default Profile;