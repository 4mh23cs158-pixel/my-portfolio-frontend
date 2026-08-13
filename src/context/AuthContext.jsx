import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";


const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [loading, setLoading] = useState(true);


  // ==========================================
  // CHECK AUTHENTICATION STATUS
  // ==========================================

  const checkAuth = async () => {

    try {

      const response = await api.get(
        "/api/auth/status"
      );

      setIsAuthenticated(
        response.data.logged_in === true
      );

    } catch (error) {

      console.error(
        "Auth status check failed:",
        error
      );

      setIsAuthenticated(false);

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // LOGIN
  // ==========================================

  const login = async (
    username,
    password
  ) => {

    try {

      /*
       * IMPORTANT:
       * Send username and password
       * as JSON in the request body.
       *
       * DO NOT use params here.
       */

      await api.post(
        "/api/auth/login",
        {
          username: username,
          password: password,
        }
      );


      /*
       * Check whether FastAPI created
       * the session successfully.
       */

      const response = await api.get(
        "/api/auth/status"
      );


      if (
        response.data.logged_in === true
      ) {

        setIsAuthenticated(true);

        return true;
      }


      setIsAuthenticated(false);

      throw new Error(
        "Login successful but admin session was not created."
      );

    } catch (error) {

      setIsAuthenticated(false);

      console.error(
        "Login failed:",
        error
      );

      throw error;
    }
  };


  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = async () => {

    try {

      await api.post(
        "/api/auth/logout"
      );

    } catch (error) {

      console.error(
        "Logout failed:",
        error
      );

    } finally {

      setIsAuthenticated(false);
    }
  };


  // ==========================================
  // CHECK AUTH WHEN APP STARTS
  // ==========================================

  useEffect(() => {

    checkAuth();

  }, []);


  // ==========================================
  // CONTEXT VALUE
  // ==========================================

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


// ==========================================
// USE AUTH HOOK
// ==========================================

export const useAuth = () => {

  const context = useContext(
    AuthContext
  );


  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }


  return context;
};