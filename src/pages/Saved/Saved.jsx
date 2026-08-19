import { Link } from "react-router-dom";
import { Heart, ArrowLeft, Search } from "lucide-react";
import { motion } from "framer-motion";

function Saved() {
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
        <div className="mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A72A47]/20 bg-[#A72A47]/10">
            <Heart
              size={22}
              className="text-[#D98A9E]"
            />
          </div>

          <h1 className="text-3xl font-semibold md:text-4xl">
            Saved Properties
          </h1>

          <p className="mt-2 text-sm text-white/35">
            Your favorite homes and apartments.
          </p>
        </div>

        {/* EMPTY STATE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[400px] flex-col items-center justify-center rounded-[30px] border border-white/[0.08] bg-white/[0.035] px-6 text-center backdrop-blur-2xl"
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
            When you find a property you love, save it here
            and come back to it anytime.
          </p>

          <Link
            to="/properties"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#A83252] to-[#64182E] px-6 py-3.5 text-sm font-semibold shadow-lg shadow-[#7C1730]/20 transition hover:-translate-y-0.5"
          >
            <Search size={16} />
            Explore properties
          </Link>
        </motion.div>

      </div>

    </main>
  );
}

export default Saved;