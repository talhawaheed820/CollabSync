import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/authContext";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const features = [
  { icon: "⚡", title: "Real-time Collaboration", desc: "See changes instantly as your team works. No refresh needed." },
  { icon: "🎯", title: "Kanban Boards",           desc: "Drag-and-drop task management across fully customizable columns." },
  { icon: "📊", title: "Analytics Dashboard",     desc: "Track productivity, visualize progress, and make data-driven decisions." },
  { icon: "🔐", title: "Role-based Access",        desc: "Admin, Member, and Viewer roles to control who can do what." },
  { icon: "🔔", title: "Activity Feed",            desc: "Live activity stream showing every action across your workspace." },
  { icon: "🚀", title: "Workspaces",               desc: "Organize teams into isolated workspaces with custom invite codes." },
];

const stats = [
  { value: "10k+",  label: "Teams" },
  { value: "500k+", label: "Tasks Done" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★",  label: "Rating" },
];

const FADE_UP = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// Mobile pe sirf 2 columns dikhao
const kanbanColsMobile = [
  { name: "To Do",       color: "#818cf8", tasks: ["Dashboard UI", "Auth system"] },
  { name: "In Progress", color: "#f59e0b", tasks: ["Mobile layout", "Dark mode"] },
];
const kanbanColsDesktop = [
  { name: "Backlog",     color: "#7e7ea0", tasks: ["Research UX flows", "API design"] },
  { name: "In Progress", color: "#f59e0b", tasks: ["Dashboard UI", "Auth system"] },
  { name: "Review",      color: "#818cf8", tasks: ["Mobile layout", "Dark mode"] },
  { name: "Done",        color: "#10b981", tasks: ["Landing page", "DB schema"] },
];

function KanbanMockup() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const cols = isMobile ? kanbanColsMobile : kanbanColsDesktop;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{
        marginTop: "48px",
        borderRadius: "18px",
        overflow: "hidden",
        border: "1.5px solid var(--border)",
        boxShadow: "0 0 0 1px rgba(91,110,248,0.20), 0 40px 100px rgba(0,0,0,0.75)",
        maxWidth: "860px",
        marginLeft: "auto",
        marginRight: "auto",
      }}>

      {/* Browser bar */}
      <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 14px", background: "#0c0c18", borderBottom: "1px solid var(--border)" }}>
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f43f5e", flexShrink: 0 }} />
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f59e0b", flexShrink: 0 }} />
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981", flexShrink: 0 }} />
        <div style={{ flex: 1, textAlign: "center" }}>
          <span style={{ fontSize: "10px", color: "var(--text-muted)", background: "rgba(255,255,255,0.06)", border: "1px solid var(--border)", borderRadius: "6px", padding: "2px 12px" }}>
            app.collabsync.io/dashboard
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", background: "#08080f" }}>

        {/* Sidebar — desktop only */}
        {!isMobile && (
          <div style={{ width: "150px", borderRight: "1px solid var(--border)", background: "#070710", padding: "10px", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "5px 7px", marginBottom: "10px" }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "linear-gradient(135deg,#5b6ef8,#7c3aed)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>CS</div>
              <span style={{ fontSize: "11px", fontWeight: 700 }}>CollabSync</span>
            </div>
            {[
              { icon: "⊞", label: "Dashboard", active: false },
              { icon: "📁", label: "Projects",  active: true  },
              { icon: "📊", label: "Analytics", active: false },
              { icon: "🔔", label: "Activity",  active: false },
            ].map(item => (
              <div key={item.label} style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "5px 7px", borderRadius: "6px", fontSize: "10px",
                background:   item.active ? "rgba(91,110,248,0.14)" : "transparent",
                color:        item.active ? "#818cf8" : "var(--text-secondary)",
                border:       item.active ? "1px solid rgba(91,110,248,0.35)" : "1px solid transparent",
                fontWeight:   item.active ? 600 : 400,
                marginBottom: "2px",
              }}>
                <span>{item.icon}</span><span>{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Kanban area */}
        <div style={{ flex: 1, padding: isMobile ? "12px" : "14px", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: isMobile ? "12px" : "13px", fontFamily: "var(--font-display)", marginBottom: "2px" }}>Project Alpha</div>
              <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>{isMobile ? "2 cols · 4 tasks" : "4 columns · 16 tasks"}</div>
            </div>
            <div style={{ fontSize: "10px", padding: "4px 9px", borderRadius: "7px", background: "rgba(91,110,248,0.14)", border: "1px solid rgba(91,110,248,0.35)", color: "#818cf8", fontWeight: 600, whiteSpace: "nowrap" }}>+ Add Task</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols.length}, 1fr)`, gap: "8px" }}>
            {cols.map(col => (
              <div key={col.name} style={{ borderRadius: "10px", padding: "9px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ fontSize: "9px", fontWeight: 700, color: col.color, fontFamily: "var(--font-display)" }}>{col.name}</span>
                  <span style={{ fontSize: "8px", padding: "1px 5px", borderRadius: "99px", background: "rgba(255,255,255,0.07)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>{col.tasks.length}</span>
                </div>
                {col.tasks.map((task, j) => (
                  <div key={j} style={{ borderRadius: "7px", padding: "7px", marginBottom: "5px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: "9px", color: "var(--text-primary)", marginBottom: "5px", lineHeight: 1.3 }}>{task}</div>
                    <div style={{ height: "3px", borderRadius: "99px", background: "rgba(255,255,255,0.08)" }}>
                      <div style={{ height: "100%", borderRadius: "99px", width: `${45 + j * 35}%`, background: col.color, opacity: 0.8 }} />
                    </div>
                  </div>
                ))}
                <div style={{ borderRadius: "6px", padding: "5px", textAlign: "center", fontSize: "9px", border: "1px dashed var(--border)", color: "var(--text-muted)" }}>+ Add</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const { user } = useAuth();
  const router   = useRouter();
  useEffect(() => { if (user) router.replace("/dashboard"); }, [user, router]);

  return (
    <div className="mesh-bg min-h-screen text-white" style={{ fontFamily: "var(--font-body)", overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{ borderBottom: "1px solid var(--border)", position: "relative", zIndex: 10 }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          padding: "0 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: "60px", gap: "8px",
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "inherit", flexShrink: 0 }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "12px", background: "linear-gradient(135deg,#5b6ef8,#7c3aed)", border: "1.5px solid rgba(255,255,255,0.25)", fontFamily: "var(--font-display)", flexShrink: 0 }}>CS</div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", whiteSpace: "nowrap" }}>CollabSync</span>
          </Link>

          {/* Desktop links — hidden on mobile */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "var(--text-secondary)" }}
            className="hidden md:flex">
            <a href="#features" style={{ color: "var(--text-secondary)", textDecoration: "none", padding: "6px 12px" }}>Features</a>
            <a href="#stats"    style={{ color: "var(--text-secondary)", textDecoration: "none", padding: "6px 12px" }}>Stats</a>
          </div>

          {/* Buttons — both always visible */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
            <Link href="/auth/login" style={{
              fontSize: "13px", padding: "7px 14px", borderRadius: "10px",
              background: "rgba(255,255,255,0.07)", border: "1px solid var(--border)",
              color: "var(--text-primary)", textDecoration: "none", fontWeight: 500,
              whiteSpace: "nowrap", display: "inline-flex", alignItems: "center",
            }}>Sign In</Link>
            <Link href="/auth/signup" style={{
              fontSize: "13px", padding: "7px 14px", borderRadius: "10px",
              background: "linear-gradient(135deg,#5b6ef8,#7c6ff5)",
              border: "1px solid rgba(255,255,255,0.20)",
              color: "white", textDecoration: "none", fontWeight: 600,
              whiteSpace: "nowrap", display: "inline-flex", alignItems: "center",
            }}>Get Started →</Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "60px 20px 48px", maxWidth: "900px", margin: "0 auto" }}>
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>

          <motion.div variants={FADE_UP}>
            <span className="badge badge-blue" style={{ marginBottom: "24px", display: "inline-flex" }}>
              ✦ Real-time collaboration — now live
            </span>
          </motion.div>

          <motion.h1 variants={FADE_UP} style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 8vw, 5rem)",
            fontWeight: 800, lineHeight: 1.08,
            letterSpacing: "-0.02em", marginBottom: "20px",
          }}>
            Where teams build<br />
            <span className="gradient-text">extraordinary things</span>
          </motion.h1>

          <motion.p variants={FADE_UP} style={{
            fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
            color: "var(--text-secondary)",
            maxWidth: "560px", margin: "0 auto 32px", lineHeight: 1.7,
          }}>
            CollabSync brings your team together with real-time kanban boards,
            powerful analytics, and collaboration tools your team will actually love.
          </motion.p>

          <motion.div variants={FADE_UP} style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "14px" }}>
            <Link href="/auth/signup" style={{
              fontSize: "1rem", padding: "13px 32px", borderRadius: "12px",
              background: "linear-gradient(135deg,#5b6ef8,#7c6ff5)",
              border: "1px solid rgba(255,255,255,0.20)", color: "white",
              textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center",
            }}>Start for free →</Link>
            <Link href="/auth/login" style={{
              fontSize: "1rem", padding: "13px 32px", borderRadius: "12px",
              background: "rgba(255,255,255,0.07)", border: "1px solid var(--border)",
              color: "var(--text-primary)", textDecoration: "none", fontWeight: 500,
              display: "inline-flex", alignItems: "center",
            }}>Sign in</Link>
          </motion.div>

          <motion.p variants={FADE_UP} style={{ fontSize: "11px", color: "var(--text-muted)" }}>
            No credit card required · Free forever plan · Setup in 2 minutes
          </motion.p>
        </motion.div>

        <KanbanMockup />
      </section>

      {/* ── STATS ── */}
      <section id="stats" style={{ position: "relative", zIndex: 10, padding: "56px 20px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        {/* 2x2 on mobile, 4 cols on desktop */}
        <div style={{
          maxWidth: "860px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "14px", textAlign: "center",
        }}>
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }} viewport={{ once: true }}
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: "16px", padding: "24px 12px" }}>
              <div className="gradient-text" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,5vw,2.4rem)", fontWeight: 800, marginBottom: "6px" }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ position: "relative", zIndex: 10, padding: "80px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="badge badge-blue" style={{ marginBottom: "18px", display: "inline-flex" }}>✦ Features</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "12px" }}>
              Everything your team needs
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--text-secondary)" }}>
              Built for modern product teams who move fast.
            </p>
          </motion.div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} viewport={{ once: true }}
              className="glow-card"
              style={{ padding: "26px" }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", marginBottom: "18px",
                background: "rgba(91,110,248,0.12)", border: "1px solid rgba(91,110,248,0.28)",
              }}>{f.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", marginBottom: "9px" }}>{f.title}</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", zIndex: 10, padding: "64px 20px", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div style={{
            maxWidth: "640px", margin: "0 auto",
            borderRadius: "24px", padding: "clamp(36px,8vw,72px) clamp(24px,6vw,48px)",
            background: "rgba(91,110,248,0.08)",
            border: "1.5px solid rgba(91,110,248,0.35)",
            boxShadow: "0 0 80px rgba(91,110,248,0.10), inset 0 1px 0 rgba(255,255,255,0.07)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(91,110,248,0.20) 0%, transparent 70%)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: "36px", marginBottom: "14px" }}>🚀</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.7rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "12px" }}>
                Ready to ship faster?
              </h2>
              <p style={{ fontSize: "1rem", color: "var(--text-secondary)", marginBottom: "28px", lineHeight: 1.6 }}>
                Join thousands of teams already using CollabSync.
              </p>
              <Link href="/auth/signup" style={{
                fontSize: "1rem", padding: "14px 36px", borderRadius: "14px",
                background: "linear-gradient(135deg,#5b6ef8,#7c6ff5)",
                border: "1px solid rgba(255,255,255,0.20)", color: "white",
                textDecoration: "none", fontWeight: 600, display: "inline-flex",
              }}>
                Start for free — no credit card
              </Link>
              <p style={{ marginTop: "12px", fontSize: "11px", color: "var(--text-muted)" }}>Setup takes under 2 minutes</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ position: "relative", zIndex: 10, padding: "24px 20px", textAlign: "center", borderTop: "1px solid var(--border)", color: "var(--text-muted)", fontSize: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "6px" }}>
          <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "linear-gradient(135deg,#5b6ef8,#7c3aed)", border: "1px solid rgba(255,255,255,0.20)", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>CS</div>
          <span style={{ fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>CollabSync</span>
        </div>
        <p>© 2025 CollabSync. Built with Next.js, Firebase & ❤️</p>
      </footer>
    </div>
  );
}
