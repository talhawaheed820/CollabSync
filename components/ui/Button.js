import { motion } from "framer-motion";

export default function Button({ children, variant = "primary", size = "md", loading, disabled, onClick, type = "button", className = "" }) {
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-6 py-3 text-base" };
  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "text-white font-medium rounded-lg transition-all duration-200",
  };
  const dangerStyle = variant === "danger" ? { background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444" } : {};
  return (
    <motion.button whileTap={{ scale: 0.97 }} type={type} onClick={onClick} disabled={disabled || loading}
      className={`${variants[variant]} ${sizes[size]} rounded-lg flex items-center justify-center gap-2 ${className} ${disabled || loading ? "opacity-60 cursor-not-allowed" : ""}`}
      style={dangerStyle}>
      {loading && <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
      {children}
    </motion.button>
  );
}
