import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useWorkspace } from "@/lib/workspaceContext";
import { PROJECT_COLORS } from "@/utils/constants";
import toast from "react-hot-toast";

export default function ProjectsPage() {
  const { projects, tasks, createProject, activeWorkspace } = useWorkspace();
  const [showModal, setShowModal] = useState(false);
  const [name,        setName]        = useState("");
  const [description, setDescription] = useState("");
  const [color,       setColor]       = useState(PROJECT_COLORS[0]);
  const [creating,    setCreating]    = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      await createProject(name.trim(), description, color);
      toast.success("Project created!");
      setShowModal(false); setName(""); setDescription("");
    } catch { toast.error("Failed to create project"); }
    finally { setCreating(false); }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-bold mb-1">Projects</h1>
          <p className="text-sm" style={{ color: "#8888aa" }}>
            {projects.length} project{projects.length !== 1 ? "s" : ""}{activeWorkspace ? ` in "${activeWorkspace.name}"` : ""}
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary text-sm flex items-center gap-1.5">
          <span>+</span> New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="rounded-2xl p-16 text-center"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed var(--border)" }}>
          <div className="text-5xl mb-4">📁</div>
          <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
          <p className="text-sm mb-6" style={{ color: "#8888aa" }}>Create your first project to start organising tasks</p>
          <button onClick={() => setShowModal(true)} className="btn-primary text-sm px-6 py-2.5">Create Project</button>
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => {
            const pt   = tasks.filter(t => t.projectId === p.id);
            const done = pt.filter(t => t.status === "done").length;
            const pct  = pt.length ? Math.round((done / pt.length) * 100) : 0;
            return (
              <motion.div key={p.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Link href={`/dashboard/projects/${p.id}`}
                  className="block rounded-2xl p-5 group transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}
                  onMouseEnter={e => { e.currentTarget.style.background="rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.14)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor="var(--border)"; }}>

                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: `${p.color || "#4f6ef7"}20` }}>📁</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate group-hover:text-blue-400 transition-colors">{p.name}</h3>
                      {p.description && (
                        <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "#8888aa" }}>{p.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 text-xs mb-3" style={{ color: "#8888aa" }}>
                    <span>📋 {pt.length} tasks</span>
                    <span>✅ {done} done</span>
                    {pt.filter(t => t.status === "inprogress").length > 0 && (
                      <span>⚡ {pt.filter(t => t.status === "inprogress").length} active</span>
                    )}
                  </div>

                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: p.color || "#4f6ef7" }} />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs" style={{ color: "#55556a" }}>Progress</span>
                    <span className="text-xs font-semibold" style={{ color: p.color || "#4f6ef7" }}>{pct}%</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(6px)" }}
            onClick={e => e.target === e.currentTarget && setShowModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }} transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="w-full max-w-md rounded-2xl overflow-hidden"
              style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.11)", boxShadow: "0 32px 80px rgba(0,0,0,0.7)" }}>

              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <h2 className="font-semibold">New Project</h2>
                <button onClick={() => setShowModal(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 text-gray-400 text-lg leading-none">×</button>
              </div>

              <form onSubmit={handleCreate} className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Project Name *</label>
                  <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Website Redesign"
                    className="input-base text-sm" autoFocus />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)}
                    rows={2} placeholder="Optional description" className="input-base text-sm resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#55556a" }}>Accent Color</label>
                  <div className="flex gap-2 flex-wrap">
                    {PROJECT_COLORS.map(c => (
                      <button key={c} type="button" onClick={() => setColor(c)}
                        className="w-7 h-7 rounded-full transition-all"
                        style={{
                          background: c,
                          transform: color === c ? "scale(1.3)" : "scale(1)",
                          boxShadow: color === c ? `0 0 0 2px rgba(255,255,255,0.15), 0 0 0 3px ${c}` : "none",
                        }} />
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-1">
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 text-sm py-2.5">Cancel</button>
                  <button type="submit" disabled={creating} className="btn-primary flex-1 text-sm py-2.5">
                    {creating ? "Creating…" : "Create Project"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

ProjectsPage.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
