import { motion } from "framer-motion";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/ui/StatsCard";
import ActivityFeed from "@/components/ui/ActivityFeed";
import { useWorkspace } from "@/lib/workspaceContext";
import { useAuth } from "@/lib/authContext";
import { useTaskStats } from "@/hooks/useTaskStats";

export default function DashboardHome() {
  const { user }       = useAuth();
  const { tasks, projects, activeWorkspace, createWorkspace } = useWorkspace();
  const stats          = useTaskStats();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Welcome banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl md:text-3xl font-bold mb-1">
          {greeting()}, {user?.displayName?.split(" ")[0] || "there"} 👋
        </h2>
        <p className="text-sm" style={{ color: "#8888aa" }}>
          {activeWorkspace
            ? `You're in the "${activeWorkspace.name}" workspace`
            : "Create or join a workspace to get started"}
        </p>
      </motion.div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon="📋" label="Total Tasks"  value={stats.total}      color="#4f6ef7" delay={0}    />
        <StatsCard icon="✅" label="Completed"    value={stats.done}       color="#22c55e" delay={0.06} change={12} />
        <StatsCard icon="⚡" label="In Progress"  value={stats.inProgress} color="#f59e0b" delay={0.12} />
        <StatsCard icon="⚠️" label="Overdue"      value={stats.overdue}    color="#ef4444" delay={0.18} change={-5} />
      </div>

      {/* Projects + Activity */}
      <div className="grid lg:grid-cols-5 gap-6">

        {/* Projects (3/5 cols) */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-base">Recent Projects</h3>
            <Link href="/dashboard/projects"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: "#4f6ef7" }}>View all →</Link>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-2xl p-10 text-center"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed var(--border)" }}>
              <div className="text-4xl mb-3">📁</div>
              <p className="font-medium mb-1">No projects yet</p>
              <p className="text-sm mb-4" style={{ color: "#8888aa" }}>Create your first project to start managing tasks</p>
              <Link href="/dashboard/projects" className="btn-primary text-sm px-5 py-2 inline-block">
                Create Project
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 5).map((p, i) => {
                const pt   = tasks.filter(t => t.projectId === p.id);
                const done = pt.filter(t => t.status === "done").length;
                const pct  = pt.length ? Math.round((done / pt.length) * 100) : 0;
                return (
                  <motion.div key={p.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}>
                    <Link href={`/dashboard/projects/${p.id}`}
                      className="flex items-center gap-4 rounded-2xl p-4 group transition-all"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.background = "rgba(255,255,255,0.07)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}>

                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                        style={{ background: `${p.color || "#4f6ef7"}20` }}>📁</div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-medium text-sm truncate group-hover:text-blue-400 transition-colors">{p.name}</span>
                          <span className="text-xs font-semibold ml-3" style={{ color: p.color || "#4f6ef7" }}>{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
                          <div className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${pct}%`, background: p.color || "#4f6ef7" }} />
                        </div>
                        <div className="flex gap-3 mt-1.5 text-xs" style={{ color: "#55556a" }}>
                          <span>{pt.length} tasks</span>
                          <span>{done} done</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Activity (2/5 cols) */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-base">Activity</h3>
            <Link href="/dashboard/activity"
              className="text-xs font-medium transition-colors hover:text-white"
              style={{ color: "#4f6ef7" }}>See all →</Link>
          </div>
          <div className="rounded-2xl p-3"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
            <ActivityFeed limit={10} compact />
          </div>
        </div>
      </div>
    </div>
  );
}

DashboardHome.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
