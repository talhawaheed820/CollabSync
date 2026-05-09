import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/lib/authContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { PageLoader } from "@/components/ui/LoadingSpinner";

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace("/auth/login");
  }, [user, loading]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [router.pathname]);

  if (loading) return <PageLoader />;
  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0a0a0f" }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
