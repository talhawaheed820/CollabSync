import { createContext, useContext, useState, useRef } from "react";
import { useAuth } from "@/lib/authContext";

function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function now() { return { toDate: () => new Date() }; }

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const { user } = useAuth();
  const [workspaces,      setWorkspaces]      = useState([]);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [projects,        setProjects]        = useState([]);
  const [tasks,           setTasks]           = useState([]);
  const [activities,      setActivities]      = useState([]);
  const loading = false;

  const activeWsRef = useRef(activeWorkspace);
  const setActiveWs = (ws) => { activeWsRef.current = ws; setActiveWorkspace(ws); };

  const logActivity = (type, description, extra = {}) => {
    if (!activeWsRef.current || !user) return;
    const entry = {
      id:          uuidv4(),
      workspaceId: activeWsRef.current.id,
      type, description,
      userId:      user.uid,
      userName:    user.displayName || user.email,
      userAvatar:  `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.displayName}`,
      createdAt:   now(),
      ...extra,
    };
    setActivities(prev => [entry, ...prev].slice(0, 50));
  };

  const createWorkspace = (name) => {
    if (!user) return;
    const ws = {
      id:         uuidv4(),
      name,
      ownerId:    user.uid,
      memberIds:  [user.uid],
      members:    [{ uid: user.uid, name: user.displayName, email: user.email, role: "Admin" }],
      createdAt:  now(),
      inviteCode: uuidv4().slice(0, 8).toUpperCase(),
    };
    setWorkspaces(prev => [...prev, ws]);
    setActiveWs(ws);
    logActivity("workspace_created", `Created workspace "${name}"`);
    return ws.id;
  };

  const renameWorkspace = (wsId, newName) => {
    setWorkspaces(prev => prev.map(w => w.id === wsId ? { ...w, name: newName } : w));
    setActiveWs(prev => prev?.id === wsId ? { ...prev, name: newName } : prev);
    logActivity("workspace_updated", `Renamed workspace to "${newName}"`);
  };

  const joinWorkspace = (inviteCode) => {
    const ws = workspaces.find(w => w.inviteCode === inviteCode);
    if (!ws) throw new Error("Invalid invite code");
    if (ws.memberIds.includes(user.uid)) throw new Error("Already a member");
    const newMember = { uid: user.uid, name: user.displayName, email: user.email, role: "Member" };
    setWorkspaces(prev => prev.map(w =>
      w.id === ws.id
        ? { ...w, memberIds: [...w.memberIds, user.uid], members: [...w.members, newMember] }
        : w
    ));
    logActivity("member_joined", `${user.displayName} joined the workspace`);
  };

  const createProject = (name, description = "", color = "#4f6ef7") => {
    if (!activeWorkspace) return;
    const p = {
      id:          uuidv4(),
      name, description, color,
      workspaceId: activeWorkspace.id,
      ownerId:     user.uid,
      createdAt:   now(),
    };
    setProjects(prev => [...prev, p]);
    logActivity("project_created", `Created project "${name}"`);
    return p.id;
  };

  const createTask = (projectId, taskData) => {
    if (!activeWorkspace || !user) return;
    const t = {
      id:            uuidv4(),
      ...taskData,
      projectId,
      workspaceId:   activeWorkspace.id,
      createdBy:     user.uid,
      createdByName: user.displayName,
      createdAt:     now(),
      status:        taskData.status   || "todo",
      priority:      taskData.priority || "medium",
    };
    setTasks(prev => [...prev, t]);
    logActivity("task_created", `Created task "${taskData.title}"`, { taskId: t.id });
    return t.id;
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(t =>
      t.id === taskId ? { ...t, ...updates, updatedAt: now() } : t
    ));
    if (updates.status) logActivity("task_moved",   `Moved task to "${updates.status}"`, { taskId });
    else                logActivity("task_updated", `Updated task`,                       { taskId });
  };

  const deleteTask = (taskId, taskTitle) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    logActivity("task_deleted", `Deleted task "${taskTitle}"`);
  };

  // Filter by active workspace
  const wsProjects  = projects.filter(p => p.workspaceId === activeWorkspace?.id);
  const wsTasks     = tasks.filter(t   => t.workspaceId === activeWorkspace?.id);
  const wsActivities= activities.filter(a => a.workspaceId === activeWorkspace?.id);

  return (
    <WorkspaceContext.Provider value={{
      workspaces, activeWorkspace, setActiveWorkspace: setActiveWs,
      projects: wsProjects, tasks: wsTasks, activities: wsActivities, loading,
      createWorkspace, renameWorkspace, joinWorkspace,
      createProject, createTask, updateTask, deleteTask, logActivity,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export const useWorkspace = () => {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
};
