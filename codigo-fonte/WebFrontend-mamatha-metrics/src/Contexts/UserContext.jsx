// src/contexts/UserContext.jsx
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import { userService } from "../services/UserService";
import { jwtDecode } from "jwt-decode";
import { userContextStore } from "./UserContextStore";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const [role, setRole] = useState("");
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(true);

  const initRef = useRef(false);

  // Sempre que o token mudar → atualizar a store global
  useEffect(() => {
    if (token) {
      userContextStore.setToken(token);
    } else {
      userContextStore.clear();
    }
  }, [token]);

  useEffect(() => {
    const initializeAuth = async () => {
      if (initRef.current) return;
      initRef.current = true;

      const publicRoutes = ["/", "/login"];
      const currentPath = window.location.pathname;

      if (publicRoutes.includes(currentPath)) {
        setLoading(false);
        return;
      }

      try {
        const data = await userService.refreshToken();

        if (data?.jwtToken) {
          setToken(data.jwtToken);

          const decoded = jwtDecode(data.jwtToken);
          setUserId(decoded.nameid);
          setRole(decoded.role);
        } else {
          setToken(null);
        }
      } catch (err) {
        console.warn("initializeAuth: refresh falhou", err);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const data = await userService.authenticate(email, password);
    if (data?.jwtToken) {
      setToken(data.jwtToken);
    }
    return data;
  };

  const logout = async () => {
    try {
      await userService.logout();
    } catch (err) {
      console.warn("logout servidor falhou:", err);
    } finally {
      setToken(null);
      setRole("");
      setUserId("");
    }
  };

  return (
    <UserContext.Provider
      value={{
        role,
        setRole,
        token,
        setToken,
        userId,
        setUserId,
        login,
        logout,
        loading,
      }}
    >
      {!loading && children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be inside UserProvider");
  return ctx;
}
