const VARIANTS = {
  default: { bg: "rgba(255,255,255,0.08)", color: "#8888aa" },
  blue: { bg: "rgba(79,110,247,0.15)", color: "#7b96fa" },
  green: { bg: "rgba(34,197,94,0.12)", color: "#22c55e" },
  yellow: { bg: "rgba(245,158,11,0.12)", color: "#f59e0b" },
  red: { bg: "rgba(239,68,68,0.12)", color: "#ef4444" },
  purple: { bg: "rgba(168,85,247,0.12)", color: "#a78bfa" },
};

export default function Badge({ children, variant = "default", dot = false }) {
  const style = VARIANTS[variant] || VARIANTS.default;
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ background: style.bg, color: style.color }}>
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: style.color }}></span>}
      {children}
    </span>
  );
}
