import {createContext, useState} from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState(
    localStorage.getItem("token")
  );

    const login = (token: string) => {
        localStorage.setItem("token", token);
        setToken(token);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}   