// app/(admin)/admin/login/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      console.log("Login Success");
      router.push("/admin");
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      {/* bg grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none opacity-15"
        style={{
          background: "radial-gradient(circle,#FF3D00,transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-0.5 mb-10">
          <span className="text-3xl font-black tracking-tighter text-white">
            ANI
          </span>
          <span className="text-3xl font-black tracking-tighter text-[#FF3D00]">
            DROP
          </span>
          <span className="ml-2 text-xs font-bold text-white/20 border border-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
            Admin
          </span>
        </div>

        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8">
          <h1 className="text-xl font-black text-white mb-1">Welcome back</h1>
          <p className="text-sm text-white/30 mb-7">
            Sign in to your admin account
          </p>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 mb-5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-[10px] font-black text-white/30 uppercase tracking-[0.15em] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@anidrop.com"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white text-sm placeholder-white/20 outline-none focus:border-[#FF3D00]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-white/30 uppercase tracking-[0.15em] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/8 text-white text-sm placeholder-white/20 outline-none focus:border-[#FF3D00]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#FF3D00] text-white font-black text-sm rounded-xl hover:bg-[#FF5722] disabled:opacity-50 transition-all hover:scale-[1.01] active:scale-[0.99] mt-1 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin"
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="rgba(255,255,255,.3)"
                      strokeWidth="3"
                    />
                    <path
                      fill="white"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-white/15 mt-6">
          AniDrop Admin Portal · Restricted Access
        </p>
      </div>
    </main>
  );
}
