import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";

function AuthProvider({ children }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const session = localStorage.getItem("session");
    if (session) {
      setSession(JSON.parse(session));
    }
  }, []);

  const login = async (username, password) => {
    try {
      const response = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error("Usuario o contraseña incorrectos");
      }

      const data = await response.json();
      // data.token contiene el token
      const userSession = { username, token: data.token };
      setSession(userSession);
      localStorage.setItem("session", JSON.stringify(userSession));

      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("session");
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, login, logout, isLoggedIn: !!session }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;