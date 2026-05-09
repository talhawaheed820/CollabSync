import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import KanbanBoard from "@/components/kanban/KanbanBoard";
import { useWorkspace } from "@/lib/workspaceContext";
import { useTaskStats } from "@/hooks/useTaskStats";
import Link from "next/link";

export default function ProjectPage() {
  const router      = useRouter();
  const { id }      = router.query;
  const { projects } = useWorkspace();
  const project     = useMemo(() => projects.find(p => p.id === id), [projects, id]);
  const stats       = useTaskStats(id);

  if (!id) return null;

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs mb-4" style={{ color: "#8888aa" }}>
        <Link href="/dashboard/projects" className="hover:text-white transition-colors">Projects</Link>
        <span>/</span>
        <span className="text-white">{project?.name || "Loading…"}</span>
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-center gap-4 mb-5">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `${project?.color || "#4f6ef7"}20` }}>📁</div>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold truncate">{project?.name || "Project"}</h1>
          {project?.description && (
            <p className="text-sm truncate" style={{ color: "#8888aa" }}>{project.description}</p>
          )}
        </div>

        {/* Mini stats */}
        <div className="flex items-center gap-3 flex-wrap">
          {[
            { label: "Total",       value: stats.total,      color: "#8888aa" },
            { label: "In Progress", value: stats.inProgress, color: "#f59e0b" },
            { label: "Done",        value: stats.done,       color: "#22c55e" },
          ].map(s => (
            <div key={s.label} className="text-center px-3 py-1.5 rounded-xl"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="text-base font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs" style={{ color: "#55556a" }}>{s.label}</div>
            </div>
          ))}
          <div className="text-center px-3 py-1.5 rounded-xl"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="text-base font-bold" style={{ color: project?.color || "#4f6ef7" }}>
              {stats.completionRate}%
            </div>
            <div className="text-xs" style={{ color: "#55556a" }}>Complete</div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full mb-5 overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${stats.completionRate}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: project?.color || "#4f6ef7" }} />
      </div>

      {/* Kanban */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <KanbanBoard projectId={id} />
      </div>
    </div>
  );
}

ProjectPage.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
