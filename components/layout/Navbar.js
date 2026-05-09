import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/authContext";
import { useWorkspace } from "@/lib/workspaceContext";
import toast from "react-hot-toast";

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/dashboard/projects": "Projects",
  "/dashboard/analytics": "Analytics",
  "/dashboard/activity": "Activity",
  "/dashboard/settings": "Settings",
};

export default function Navbar({ onMenuClick }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { activeWorkspace } = useWorkspace();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const title = PAGE_TITLES[router.pathname] ||
    (router.pathname.includes("/projects/") ? "Kanban Board" : "CollabSync");

  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push("/");
    toast.success("Signed out successfully");
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 h-14 flex-shrink-0"
      style={{ background: "rgba(10,10,15,0.92)", borderBottom: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(16px)" }}>

      {/* Left */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors flex flex-col gap-1">
          <span className="block w-4 h-0.5 rounded-full bg-gray-400"></span>
          <span className="block w-4 h-0.5 rounded-full bg-gray-400"></span>
          <span className="block w-3 h-0.5 rounded-full bg-gray-400"></span>
        </button>
        <div>
          <h1 className="font-semibold text-sm md:text-base leading-tight">{title}</h1>
          {activeWorkspace && (
            <p className="text-xs hidden sm:block truncate max-w-[200px]" style={{ color: "#55556a" }}>
              {activeWorkspace.name}
            </p>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Live badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
          style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22c55e" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          Live
        </div>

        {/* User menu */}
        <div ref={menuRef} className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
            <img
              src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${user?.displayName || user?.email}`}
              className="w-7 h-7 rounded-full bg-gray-700 flex-shrink-0"
              alt="avatar"
            />
            <span className="hidden sm:block text-sm font-medium">
              {user?.displayName?.split(" ")[0] || "User"}
            </span>
            <svg className="w-3 h-3 hidden sm:block" style={{ color: "#8888aa" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }} transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-52 rounded-xl overflow-hidden z-50"
                style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>

                <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  <div className="flex items-center gap-2.5">
                    <img src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${user?.displayName}`}
                      className="w-8 h-8 rounded-full" alt="" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{user?.displayName}</p>
                      <p className="text-xs truncate" style={{ color: "#55556a" }}>{user?.email}</p>
                    </div>
                  </div>
                </div>

                <div className="py-1">
                  <button onClick={() => { router.push("/dashboard"); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 hover:bg-white/5 transition-colors">
                    <span>⊞</span> Dashboard
                  </button>
                  <button onClick={() => { router.push("/dashboard/settings"); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 hover:bg-white/5 transition-colors">
                    <span>⚙️</span> Settings
                  </button>
                  <button onClick={() => { router.push("/dashboard/analytics"); setMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 hover:bg-white/5 transition-colors">
                    <span>📊</span> Analytics
                  </button>
                  <div className="border-t my-1" style={{ borderColor: "rgba(255,255,255,0.06)" }} />
                  <button onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 hover:bg-white/5 transition-colors"
                    style={{ color: "#ef4444" }}>
                    <span>↩</span> Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
