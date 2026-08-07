import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <h1 className="font-bold text-lg">
          Employee Portal
        </h1>

        <div className="flex gap-6">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/concepts">Concepts</Link>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
