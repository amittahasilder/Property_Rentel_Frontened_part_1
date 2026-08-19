function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5 pt-28 bg-[#070506]">

      <div className="w-full max-w-md rounded-[30px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">

        <p className="text-xs uppercase tracking-[0.25em] text-[#C34A68]">
          Welcome Back
        </p>

        <h1 className="mt-3 text-3xl font-semibold text-white">
          Sign in
        </h1>

        <p className="mt-3 text-sm text-white/40">
          Access your premium rental experience.
        </p>

        <div className="mt-8 space-y-4">

          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition focus:border-[#A72A47]/50"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-white outline-none transition focus:border-[#A72A47]/50"
          />

          <button
            type="button"
            className="w-full rounded-2xl bg-gradient-to-r from-[#A72A47] to-[#5A1225] py-4 text-sm font-semibold transition hover:scale-[1.01]"
          >
            Sign in
          </button>

        </div>

      </div>

    </main>
  );
}

export default Login;