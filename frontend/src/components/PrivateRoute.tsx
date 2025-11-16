import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../context/AuthContext";

const PrivateRoute = () => {
  const token = useAuthStore((state) => state.token);

  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;
