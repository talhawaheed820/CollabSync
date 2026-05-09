import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/authContext";
import toast from "react-hot-toast";

export default function SignupPage() {
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const { signup } = useAuth();
  const router     = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await signup(email, password, name);
      toast.success("Account created! Welcome to CollabSync 🎉");
      router.push("/dashboard");
    } catch (err) {
      const msg =
        err.code === "auth/email-already-in-use" ? "An account with this email already exists" :
        err.message || "Signup failed";
      toast.error(msg);
    } finally { setLoading(false); }
  };

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ["", "#f43f5e", "#f59e0b", "#10b981"];
  const strengthLabels = ["", "Too short", "Good", "Strong ✓"];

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
          <h1 className="text-3xl font-extrabold mb-2" style={{ fontFamily: "var(--font-display)" }}>Create your account</h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Free forever · No credit card needed</p>
        </div>

        {/* Card */}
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
                Full name
              </label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                required placeholder="Ahmed Khan" className="input-base" autoFocus />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--text-secondary)", letterSpacing: "0.09em" }}>
                Email address
              </label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                required placeholder="you@company.com" className="input-base" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--text-secondary)", letterSpacing: "0.09em" }}>
                Password
              </label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                required placeholder="Min. 6 characters" className="input-base" />

              {password.length > 0 && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2.5">
                  <div className="flex gap-1.5 mb-1.5">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex-1 h-1.5 rounded-full transition-all duration-300"
                        style={{ background: i <= strength ? strengthColors[strength] : "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.05)" }} />
                    ))}
                  </div>
                  <p className="text-xs font-medium" style={{ color: strengthColors[strength] }}>
                    {strengthLabels[strength]}
                  </p>
                </motion.div>
              )}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 rounded-xl">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 rounded-full animate-spin"
                    style={{ borderColor: "rgba(255,255,255,0.25)", borderTopColor: "white" }} />
                  Creating account…
                </span>
              ) : "Create Account →"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1" style={{ height: "1px", background: "var(--border)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>or</span>
            <div className="flex-1" style={{ height: "1px", background: "var(--border)" }} />
          </div>

          <p className="text-center text-sm" style={{ color: "var(--text-secondary)" }}>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold" style={{ color: "#818cf8" }}>Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: "var(--text-muted)" }}>
          By creating an account you agree to our Terms &amp; Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}
