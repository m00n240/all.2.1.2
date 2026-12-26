// 보호 라우트: 로그인한 사람만 안쪽 페이지(<Outlet />)를 볼 수 있음
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 확인이 끝나기 전에 보내 버리면, 로그인한 사람도 새로고침할 때 쫓겨나므로 기다림
  if (loading) return <Loading message="로그인 확인 중..." />;
  // 로그인 안 함 → 로그인 페이지로. 원래 가려던 주소(from)를 같이 넘겨서 로그인 후 돌아오게 함
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
};

export default ProtectedRoute;
