import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/authContext";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [showPwd,  setShowPwd]  = useState(false);
  const { login } = useAuth();
  const router    = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      router.push("/dashboard");
    } catch (err) {
      const msg =
        err.code === "auth/invalid-credential"  ? "Incorrect email or password" :
        err.code === "auth/user-not-found"       ? "No account found with this email" :
        err.message || "Login failed";
      toast.error(msg);
    } finally { setLoading(false); }
  };

  return (
    <div className="mesh-bg min-h-screen flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm"
              style={{ background: "linear-gradient(135deg,#5b6ef8,#7c3aed)", fontFamily: "var(--font-display)", border: "1.5px solid rgba(255,255,255,0.2)" }}>
              CS
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: "var(--font-display)" }}>CollabSync</span>
          </Link>
          <h1 className="text-3xl font-extrabold mb-2" style={{ fontFamily: "var(--font-display)" }}>Welcome back</h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Sign in to continue to your workspace</p>
        </div>

        {/* Card with strong visible border */}
        <div className="rounded-2xl p-7"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1.5px solid var(--border)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--text-secondary)", letterSpacing: "0.09em" }}>
                Email address
              </label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                required placeholder="you@company.com" className="input-base" autoFocus />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--text-secondary)", letterSpacing: "0.09em" }}>
                Password
              </label>
              <div className="relative">
                <input type={showPwd ? "text" : "password"} value={password}
                  onChange={e => setPassword(e.target.value)}
                  required placeholder="••••••••" className="input-base" style={{ paddingRight: "60px" }} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold transition-colors"
                  style={{ color: "var(--text-secondary)" }}>
                  {showPwd ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 rounded-xl">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 rounded-full animate-spin"
                    style={{ borderColor: "rgba(255,255,255,0.25)", borderTopColor: "white" }} />
                  Signing in…
                </span>
              ) : "Sign In →"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1" style={{ height: "1px", background: "var(--border)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>or</span>
            <div className="flex-1" style={{ height: "1px", background: "var(--border)" }} />
          </div>

          <p className="text-center text-sm" style={{ color: "var(--text-secondary)" }}>
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="font-semibold" style={{ color: "#818cf8" }}>
              Create one free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
