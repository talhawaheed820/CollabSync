import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspace } from "@/lib/workspaceContext";
import toast from "react-hot-toast";

const WORKSPACE_COLORS = [
  "linear-gradient(135deg, #5b6ef8, #7c3aed)",
  "linear-gradient(135deg, #06b6d4, #0284c7)",
  "linear-gradient(135deg, #10b981, #059669)",
  "linear-gradient(135deg, #f59e0b, #ea580c)",
  "linear-gradient(135deg, #f43f5e, #9f1239)",
  "linear-gradient(135deg, #a78bfa, #7c3aed)",
];

function getColor(name = "") {
  const idx = name.charCodeAt(0) % WORKSPACE_COLORS.length;
  return WORKSPACE_COLORS[idx];
}

export default function WorkspaceSwitcher() {
  const { workspaces, activeWorkspace, setActiveWorkspace, createWorkspace } = useWorkspace();
  const [open,     setOpen]     = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name,     setName]     = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      await createWorkspace(name.trim());
      toast.success("Workspace created!");
      setName(""); setShowForm(false); setOpen(false);
    } catch { toast.error("Failed to create workspace"); }
    finally { setCreating(false); }
  };

  return (
    <div className="relative">
      {/* Trigger button */}
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all w-full text-sm group"
        style={{
          background: open ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${open ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)"}`,
        }}>
        {/* Avatar */}
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: getColor(activeWorkspace?.name),
            fontFamily: "var(--font-display)",
          }}>
          {activeWorkspace?.name?.[0]?.toUpperCase() || "W"}
        </div>

        <div className="flex-1 text-left min-w-0">
          <p className="text-xs font-semibold truncate" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
            {activeWorkspace?.name || "Select workspace"}
          </p>
          <p className="text-xs truncate" style={{ color: "var(--text-muted)", fontSize: "10px" }}>
            {workspaces.length} workspace{workspaces.length !== 1 ? "s" : ""}
          </p>
        </div>

        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}
          className="text-xs flex-shrink-0" style={{ color: "var(--text-muted)" }}>
          ▾
        </motion.span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl overflow-hidden"
            style={{
              background: "#0e0e16",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(91,110,248,0.08)",
            }}>

            {/* Header */}
            <div className="px-3 pt-3 pb-1.5">
              <p className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--text-muted)", letterSpacing: "0.1em", fontSize: "10px" }}>
                Your Workspaces
              </p>
            </div>

            {/* Workspace list */}
            <div className="px-1.5 pb-1.5">
              {workspaces.map(ws => (
                <button key={ws.id}
                  onClick={() => { setActiveWorkspace(ws); setOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all text-left mb-0.5"
                  style={{
                    background: activeWorkspace?.id === ws.id ? "rgba(91,110,248,0.1)" : "transparent",
                    border: `1px solid ${activeWorkspace?.id === ws.id ? "rgba(91,110,248,0.2)" : "transparent"}`,
                  }}
                  onMouseEnter={e => { if (activeWorkspace?.id !== ws.id) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                  onMouseLeave={e => { if (activeWorkspace?.id !== ws.id) e.currentTarget.style.background = "transparent"; }}>

                  <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: getColor(ws.name), fontFamily: "var(--font-display)" }}>
                    {ws.name?.[0]?.toUpperCase()}
                  </div>

                  <span className="flex-1 truncate font-medium"
                    style={{
                      color: activeWorkspace?.id === ws.id ? "#818cf8" : "var(--text-primary)",
                      fontSize: "0.8rem",
                    }}>
                    {ws.name}
                  </span>

                  {activeWorkspace?.id === ws.id && (
                    <span style={{ color: "#818cf8", fontSize: "11px" }}>✓</span>
                  )}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="mx-3 my-1" style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

            {/* New workspace */}
            <div className="px-1.5 pb-1.5 pt-1">
              {!showForm ? (
                <button onClick={() => setShowForm(true)}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm transition-all"
                  style={{ color: "var(--text-secondary)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "var(--text-primary)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-secondary)"; }}>
                  <div className="w-6 h-6 rounded-md flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px dashed rgba(255,255,255,0.1)" }}>
                    <span style={{ fontSize: "14px", lineHeight: 1 }}>+</span>
                  </div>
                  <span style={{ fontSize: "0.8rem" }}>New workspace</span>
                </button>
              ) : (
                <motion.form onSubmit={handleCreate}
                  initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                  className="p-2 pt-1">
                  <input value={name} onChange={e => setName(e.target.value)}
                    placeholder="Workspace name"
                    className="input-base mb-2"
                    style={{ fontSize: "0.8rem", padding: "0.5rem 0.7rem" }}
                    autoFocus />
                  <div className="flex gap-1.5">
                    <button type="submit" disabled={creating}
                      className="flex-1 text-xs py-1.5 rounded-lg font-medium transition-all"
                      style={{ background: "linear-gradient(135deg, #5b6ef8, #7c6ff5)", color: "white" }}>
                      {creating ? "…" : "Create"}
                    </button>
                    <button type="button" onClick={() => { setShowForm(false); setName(""); }}
                      className="flex-1 text-xs py-1.5 rounded-lg transition-all"
                      style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-secondary)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      Cancel
                    </button>
                  </div>
                </motion.form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
