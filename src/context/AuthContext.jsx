import { createContext, useContext, useEffect, useMemo, useState } from "react";

const USERS_KEY = "seoulglowindia-users";
const SESSION_KEY = "seoulglowindia-session";

const AuthContext = createContext(null);

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveSession(user);
  }, [user]);

  function showToast(message) {
    setToast(message);
  }

  function clearToast() {
    setToast(null);
  }

  function signup({ name, email, phone, password }) {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      return { success: false, error: "Please fill in all required fields." };
    }
    if (!isValidEmail(trimmedEmail)) {
      return { success: false, error: "Please enter a valid email address." };
    }
    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters." };
    }

    const users = loadUsers();
    if (users.some((u) => u.email === trimmedEmail)) {
      return { success: false, error: "An account with this email already exists." };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      password,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const session = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
    };
    setUser(session);
    showToast(`Welcome, ${trimmedName.split(" ")[0]}!`);
    return { success: true };
  }

  function login({ email, password }) {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !password) {
      return { success: false, error: "Please enter your email and password." };
    }

    const users = loadUsers();
    const match = users.find(
      (u) => u.email === trimmedEmail && u.password === password
    );

    if (!match) {
      return { success: false, error: "Invalid email or password." };
    }

    const session = {
      id: match.id,
      name: match.name,
      email: match.email,
      phone: match.phone || "",
    };
    setUser(session);
    showToast(`Welcome back, ${match.name.split(" ")[0]}!`);
    return { success: true };
  }

  function logout() {
    setUser(null);
    showToast("You have been logged out.");
  }

  function updateProfile({ name, phone }) {
    if (!user) return { success: false, error: "Not logged in." };

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      return { success: false, error: "Name is required." };
    }

    const users = loadUsers();
    const updatedUsers = users.map((u) =>
      u.id === user.id
        ? { ...u, name: trimmedName, phone: trimmedPhone }
        : u
    );
    saveUsers(updatedUsers);

    const session = { ...user, name: trimmedName, phone: trimmedPhone };
    setUser(session);
    showToast("Profile updated.");
    return { success: true };
  }

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      toast,
      signup,
      login,
      logout,
      updateProfile,
      clearToast,
    }),
    [user, toast]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
