import { useMemo } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/ui/StatsCard";
import { useWorkspace } from "@/lib/workspaceContext";
import { useTaskStats } from "@/hooks/useTaskStats";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";

const COLORS = ["#4f6ef7", "#22c55e", "#f59e0b", "#ef4444", "#a78bfa"];

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2.5 rounded-xl text-sm"
      style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,0.1)" }}>
      {label && <p className="font-semibold mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  );
};

function ChartCard({ title, subtitle, delay = 0, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="rounded-2xl p-5"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}>
      <h3 className="font-semibold mb-0.5">{title}</h3>
      {subtitle && <p className="text-xs mb-4" style={{ color: "#8888aa" }}>{subtitle}</p>}
      {children}
    </motion.div>
  );
}

// Build real weekly activity from actual task data
function buildWeeklyData(tasks) {
  const days   = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const now    = new Date();
  // Get the start of this week (Monday)
  const dayOfWeek = (now.getDay() + 6) % 7; // 0=Mon … 6=Sun
  const monday    = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek);
  monday.setHours(0, 0, 0, 0);

  return days.map((day, i) => {
    const dayStart = new Date(monday);
    dayStart.setDate(monday.getDate() + i);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayStart.getDate() + 1);

    let created   = 0;
    let completed = 0;
    tasks.forEach((t) => {
      const createdAt  = t.createdAt?.toDate  ? t.createdAt.toDate()  : t.createdAt  ? new Date(t.createdAt)  : null;
      const updatedAt  = t.updatedAt?.toDate  ? t.updatedAt.toDate()  : t.updatedAt  ? new Date(t.updatedAt)  : null;
      if (createdAt  && createdAt  >= dayStart && createdAt  < dayEnd) created++;
      if (t.status === "done" && updatedAt && updatedAt >= dayStart && updatedAt < dayEnd) completed++;
    });
    return { day, created, completed };
  });
}

export default function AnalyticsPage() {
  const { tasks, projects } = useWorkspace();
  const stats               = useTaskStats();

  const statusData = [
    { name: "Backlog",     value: stats.backlog    },
    { name: "To Do",       value: stats.todo       },
    { name: "In Progress", value: stats.inProgress },
    { name: "Review",      value: stats.review     },
    { name: "Done",        value: stats.done       },
  ];

  const priorityData = useMemo(() => {
    const m = { low: 0, medium: 0, high: 0, urgent: 0 };
    tasks.forEach((t) => { if (m[t.priority] !== undefined) m[t.priority]++; });
    return Object.entries(m).map(([k, v]) => ({
      name: k[0].toUpperCase() + k.slice(1), value: v,
    }));
  }, [tasks]);

  const projectData = useMemo(() =>
    projects.map((p) => {
      const pt    = tasks.filter((t) => t.projectId === p.id);
      const label = p.name.length > 10 ? p.name.slice(0, 10) + "…" : p.name;
      return { name: label, total: pt.length, done: pt.filter((t) => t.status === "done").length };
    }), [projects, tasks]);

  // Fix: use real task data instead of Math.random()
  const weeklyData = useMemo(() => buildWeeklyData(tasks), [tasks]);

  const axisProps = {
    tick:     { fill: "#8888aa", fontSize: 11 },
    axisLine: false,
    tickLine: false,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold mb-1">Analytics</h1>
        <p className="text-sm" style={{ color: "#8888aa" }}>Track productivity and task flow across your workspace</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon="📋" label="Total Tasks"     value={stats.total}                 color="#4f6ef7" delay={0}    />
        <StatsCard icon="✅" label="Completed"       value={stats.done}                  color="#22c55e" delay={0.06} />
        <StatsCard icon="📊" label="Completion Rate" value={`${stats.completionRate}%`}  color="#a78bfa" delay={0.12} />
        <StatsCard icon="📁" label="Projects"        value={projects.length}             color="#06b6d4" delay={0.18} />
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Weekly Activity" subtitle="Tasks created vs completed this week" delay={0.2}>
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" {...axisProps} />
              <YAxis {...axisProps} allowDecimals={false} />
              <Tooltip content={<Tip />} />
              <Legend wrapperStyle={{ color: "#8888aa", fontSize: 12 }} />
              <Line type="monotone" dataKey="created"   stroke="#4f6ef7" strokeWidth={2} dot={{ r: 3, fill: "#4f6ef7" }} name="Created"   />
              <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} dot={{ r: 3, fill: "#22c55e" }} name="Completed" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Task Status Distribution" subtitle="Tasks by column" delay={0.25}>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={52} outerRadius={82} paddingAngle={3} dataKey="value">
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<Tip />} />
              <Legend wrapperStyle={{ color: "#8888aa", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="Projects Overview" subtitle="Total vs completed tasks per project" delay={0.3}>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={projectData.length ? projectData : [{ name: "No projects", total: 0, done: 0 }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" {...axisProps} />
              <YAxis {...axisProps} allowDecimals={false} />
              <Tooltip content={<Tip />} />
              <Legend wrapperStyle={{ color: "#8888aa", fontSize: 12 }} />
              <Bar dataKey="total" fill="#4f6ef7" radius={[4,4,0,0]} name="Total" />
              <Bar dataKey="done"  fill="#22c55e" radius={[4,4,0,0]} name="Done"  />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Priority Breakdown" subtitle="Tasks grouped by priority" delay={0.35}>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={priorityData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis type="number"   {...axisProps} allowDecimals={false} />
              <YAxis type="category" dataKey="name" {...axisProps} width={64} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="value" radius={[0,4,4,0]} name="Tasks">
                {priorityData.map((_, i) => (
                  <Cell key={i} fill={["#22c55e","#f59e0b","#ef4444","#a855f7"][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

AnalyticsPage.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
