import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Dropdown({ trigger, items, align = "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen(!open)} className="cursor-pointer">{trigger}</div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }} transition={{ duration: 0.15 }}
            className={`absolute z-50 mt-1 w-48 rounded-xl overflow-hidden ${align === "right" ? "right-0" : "left-0"}`}
            style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
            {items.map((item, i) =>
              item.divider ? (
                <div key={i} className="my-1 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }} />
              ) : (
                <button key={i} onClick={() => { item.onClick?.(); setOpen(false); }}
                  disabled={item.disabled}
                  className="w-full text-left px-3 py-2.5 text-sm flex items-center gap-2.5 transition-colors hover:bg-white/5 disabled:opacity-40"
                  style={{ color: item.danger ? "#ef4444" : "#f0f0f8" }}>
                  {item.icon && <span className="text-base">{item.icon}</span>}
                  {item.label}
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
