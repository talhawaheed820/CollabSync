import { motion } from "framer-motion";

export default function StatsCard({ icon, label, value, change, color = "#4f6ef7", delay = 0, subtitle }) {
  const positive = change >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: "easeOut" }}
      className="rounded-2xl p-5 glass-hover transition-all duration-200"
      style={{
        background: "rgba(255,255,255,0.055)",
        border: "1px solid var(--border)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07)",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "var(--border-hover)";
        e.currentTarget.style.background = "rgba(255,255,255,0.09)";
        e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px ${color}30`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.background = "rgba(255,255,255,0.055)";
        e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.07)";
      }}>

      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
          {icon}
        </div>
        {change !== undefined && (
          <span className="text-xs px-2 py-1 rounded-full font-semibold"
            style={{
              background: positive ? "rgba(34,197,94,0.14)" : "rgba(239,68,68,0.14)",
              color:      positive ? "#22c55e"              : "#ef4444",
              border:     positive ? "1px solid rgba(34,197,94,0.30)" : "1px solid rgba(239,68,68,0.30)",
            }}>
            {positive ? "↑" : "↓"} {Math.abs(change)}%
          </span>
        )}
      </div>

      <div className="text-2xl font-bold tracking-tight mb-0.5">{value}</div>
      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</div>
      {subtitle && <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{subtitle}</div>}
    </motion.div>
  );
}
