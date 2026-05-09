import { motion } from "framer-motion";
import { useWorkspace } from "@/lib/workspaceContext";
import { formatRelativeTime } from "@/utils/helpers";

const TYPE_CFG = {
  task_created:     { icon: "✅", color: "#22c55e" },
  task_updated:     { icon: "✏️", color: "#60a5fa" },
  task_moved:       { icon: "↗️", color: "#f59e0b" },
  task_deleted:     { icon: "🗑️", color: "#ef4444" },
  workspace_created:{ icon: "🚀", color: "#a78bfa" },
  workspace_updated:{ icon: "⚙️", color: "#8888aa" },
  project_created:  { icon: "📁", color: "#06b6d4" },
  member_joined:    { icon: "👋", color: "#22c55e" },
};

export default function ActivityFeed({ limit = 30, compact = false }) {
  const { activities } = useWorkspace();
  const items = activities.slice(0, limit);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="text-4xl mb-3">🎯</div>
        <p className="text-sm font-medium mb-1">No activity yet</p>
        <p className="text-xs" style={{ color: "#55556a" }}>Start by creating a task or project!</p>
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      {items.map((a, i) => {
        const cfg = TYPE_CFG[a.type] || { icon: "📋", color: "#8888aa" };
        return (
          <motion.div key={a.id}
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.025 }}
            className={`flex items-start gap-3 rounded-xl hover:bg-white/[0.03] transition-colors ${compact ? "p-2" : "p-3"}`}>

            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 mt-0.5"
              style={{ background: `${cfg.color}18` }}>
              {cfg.icon}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-1.5 text-sm leading-snug">
                <img
                  src={a.userAvatar || `https://api.dicebear.com/8.x/avataaars/svg?seed=${a.userName}`}
                  className="w-4 h-4 rounded-full flex-shrink-0" alt="" />
                <span className="font-medium">{a.userName}</span>
                <span style={{ color: "#8888aa" }}>{a.description}</span>
              </div>
              <p className="text-xs mt-0.5" style={{ color: "#55556a" }}>
                {formatRelativeTime(a.createdAt)}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
