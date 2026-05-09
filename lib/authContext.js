import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Demo users stored in memory
let DEMO_USERS = {};

export function AuthProvider({ children }) {
  const [user, setUser]         = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading]               = useState(false);

  const signup = async (email, password, name) => {
    if (DEMO_USERS[email]) throw { message: "An account with this email already exists" };
    const newUser = {
      uid:         Math.random().toString(36).slice(2),
      email,
      displayName: name,
    };
    DEMO_USERS[email] = { ...newUser, password, name };
    const ud = { uid: newUser.uid, email, name, workspaces: [] };
    setUser(newUser);
    setUserData(ud);
    return newUser;
  };

  const login = async (email, password) => {
    const found = DEMO_USERS[email];
    if (!found || found.password !== password) {
      throw { message: "Incorrect email or password" };
    }
    const u = { uid: found.uid, email, displayName: found.name };
    setUser(u);
    setUserData(found);
    return u;
  };

  const logout = () => {
    setUser(null);
    setUserData(null);
  };

  return (
    <AuthContext.Provider value={{ user, userData, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
