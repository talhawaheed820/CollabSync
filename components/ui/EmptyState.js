import { motion } from "framer-motion";

export default function EmptyState({ icon, title, description, action }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="text-5xl mb-4 select-none">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {description && <p className="text-sm max-w-xs leading-relaxed mb-6" style={{ color: "#8888aa" }}>{description}</p>}
      {action}
    </motion.div>
  );
}
