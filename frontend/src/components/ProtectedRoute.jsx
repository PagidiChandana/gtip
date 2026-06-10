import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, adminOnly = false }) {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && !userInfo.user?.isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
