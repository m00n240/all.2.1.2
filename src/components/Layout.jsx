// 공통 레이아웃: 모든 페이지 위에 헤더/메뉴, 아래에 푸터
// <Outlet /> 자리에 주소에 맞는 페이지가 들어감, 로그인 상태에 따라 메뉴의 로그인/로그아웃이 바뀜
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { logOut } from "../lib/authApi";
import Toast from "./Toast";

// NavLink는 현재 주소와 같으면 isActive가 true → 메뉴에 강조 표시
const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

const Layout = () => {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    navigate("/"); // 보호 페이지에 있었다면 로그인 페이지로 튕기지 않게 먼저 홈으로
    try {
      await logOut();
      showToast("로그아웃했어요.");
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <>
      <header className="header">
        <nav className="nav">
          <NavLink to="/" className="logo">봤어요</NavLink>
          <div className="nav-menu">
            <NavLink to="/records" end className={navClass}>기록 목록</NavLink>
            <NavLink to="/records/new" className={navClass}>새 기록</NavLink>
            {/* 로그인 확인이 끝난 뒤에만 보여 줌 (깜빡임 방지) */}
            {!loading && !user && <NavLink to="/login" className={navClass}>로그인</NavLink>}
            {!loading && user && (
              <button type="button" className="nav-link nav-button" title={user.email} onClick={handleLogout}>로그아웃</button>
            )}
          </div>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">© 2026 문지영 · 코디세이 미션 1-2</footer>
      <Toast />
    </>
  );
};

export default Layout;
