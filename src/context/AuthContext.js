import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginRequest, registerRequest } from "../api/products";

const AuthContext = createContext(null);

const STORAGE_KEY = "@kampusmarket_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Cek sesi tersimpan saat aplikasi pertama kali dibuka
  React.useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setUser(JSON.parse(saved));
      } catch (e) {
        // abaikan, anggap belum login
      } finally {
        setInitializing(false);
      }
    })();
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await loginRequest(username, password);
    const loggedInUser = {
      id: data.id,
      name: `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim() || data.username,
      username: data.username,
      email: data.email,
      image: data.image,
    };
    setUser(loggedInUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    return loggedInUser;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const data = await registerRequest({ name, email, password });
    return data;
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ user, initializing, login, register, logout, isLoggedIn: !!user }),
    [user, initializing, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
