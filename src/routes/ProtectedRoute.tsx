import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
    const location = useLocation();
    const { token } = useAuth();

    return token ? (
        <Outlet />
    ) : (
        <Navigate to="/" replace state={{ from: location }} />
    );
}

export default ProtectedRoute;
