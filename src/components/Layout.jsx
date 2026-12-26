// 공통 레이아웃: 모든 페이지 위에 헤더/메뉴, 아래에 푸터
// <Outlet /> 자리에 주소에 맞는 페이지가 들어감, 로그인 상태에 따라 메뉴가 바뀜
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import { logOut } from "../lib/authApi";
import { SITE_NAME } from "../lib/constants";
import Toast from "./Toast";

const TMDB_LOGO = "https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg";

// NavLink는 현재 주소와 같으면 isActive가 true → 메뉴에 강조 표시
const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

const Layout = () => {
  const { user, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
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
        <div className="header-inner">
          <Link to="/" className="logo">{SITE_NAME}</Link>
          {user && (
            <nav className="nav" aria-label="주요 메뉴">
              <NavLink to="/records" end className={navClass}>내 기록</NavLink>
              <NavLink to="/discover" className={navClass}>추천작</NavLink>
              <NavLink to="/stats" className={navClass}>내 취향</NavLink>
              <NavLink to="/records/new" className={navClass}>기록하기</NavLink>
            </nav>
          )}
          <div className="header-side">
            <button type="button" className="text-button" onClick={toggleTheme}>
              {theme === "dark" ? "밝게 보기" : "어둡게 보기"}
            </button>
            {/* 로그인 확인이 끝난 뒤에만 보여 줌 (깜빡임 방지) */}
            {!loading && !user && <Link to="/login" className="btn btn-primary btn-small">로그인</Link>}
            {!loading && user && (
              <button type="button" className="text-button" title={user.email} onClick={handleLogout}>로그아웃</button>
            )}
          </div>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p className="footer-credit">
          <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer"><img src={TMDB_LOGO} alt="TMDB" width="92" /></a>
          <span>This product uses the TMDB API but is not endorsed or certified by TMDB.<br />책 정보 제공: 카카오(다음) 책 검색</span>
        </p>
        <p>© 2026 문지영 · 코디세이 미션 1-2</p>
      </footer>
      <Toast />
    </>
  );
};

export default Layout;
