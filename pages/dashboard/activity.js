import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ActivityFeed from "@/components/ui/ActivityFeed";
import { useWorkspace } from "@/lib/workspaceContext";

export default function ActivityPage() {
  const { activities, activeWorkspace } = useWorkspace();
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-xl font-bold mb-1">Activity Feed</h1>
        <p className="text-sm" style={{ color: "#8888aa" }}>
          {activities.length} events in {activeWorkspace?.name || "your workspace"} — updates in real-time
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl p-4"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <ActivityFeed limit={60} />
      </motion.div>
    </div>
  );
}

ActivityPage.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
