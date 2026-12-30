import { useState } from "react";
import type { FormEvent } from "react";

/* Logo files live in public/logos/. A logo hides itself if its file is missing. */
function Logo({ src, alt, size }: { src: string; alt: string; size: number }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="shrink-0 rounded-full bg-white object-contain"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your real sign-in call, for example:
      // const res = await fetch("/api/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!res.ok) throw new Error("Sign in failed");
      // router.push("/dashboard");
    } catch {
      setError("Email or password is incorrect. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-white font-sans text-stone-900 lg:grid-cols-2">
      {/* Mobile header */}
      <header className="flex items-center gap-3 bg-orange-600 px-6 py-4 text-white lg:hidden">
        <Logo src="/logos/skills-clinic.jpg" alt="Skills Clinic logo" size={36} />
        <span className="text-lg font-semibold tracking-tight">CCE Skills Clinic</span>
      </header>

      {/* Orange panel (desktop) */}
      <aside className="hidden flex-col justify-between bg-orange-600 p-14 text-white lg:flex">
        <div className="flex items-center gap-3">
          <Logo src="/logos/skills-clinic.jpg" alt="Skills Clinic logo" size={48} />
          <span className="text-xl font-semibold tracking-tight">CCE Skills Clinic</span>
        </div>

        <div className="max-w-md">
          <h2 className="text-5xl font-semibold leading-tight tracking-tight">Hello, mentor.</h2>
          <p className="mt-6 text-lg text-white/90">
            Help students in BSIT, BSCS, BSEMC, BMMA and BLIS catch up on the skills they find hard.
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3">
            <Logo src="/logos/um.png" alt="University of Mindanao seal" size={48} />
            <Logo src="/logos/cce.jpg" alt="College of Computing Education seal" size={48} />
          </div>
          <p className="mt-4 text-sm font-medium">University of Mindanao</p>
          <p className="text-sm text-white/90">College of Computing Education</p>
          <p className="mt-6 text-sm text-white/90">#WeLearnWeShare</p>
        </div>
      </aside>

      {/* Form */}
      <main className="flex items-center px-6 py-12 sm:px-12 lg:px-20">
        <form onSubmit={handleSubmit} noValidate className="w-full max-w-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-stone-600">Sign in to see your students and sessions.</p>

          <div className="mt-10">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full border-0 border-b border-stone-300 bg-transparent py-2 text-base focus:border-b-2 focus:border-orange-600 focus:outline-none"
            />
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-sm text-stone-600 underline hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full border-0 border-b border-stone-300 bg-transparent py-2 text-base focus:border-b-2 focus:border-orange-600 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full bg-stone-900 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="mt-6 text-center text-sm text-stone-600">
            <a href="/forgot-password" className="font-medium text-stone-900 underline">
              Forgot password?
            </a>
          </p>
        </form>
      </main>
    </div>
  );
}
