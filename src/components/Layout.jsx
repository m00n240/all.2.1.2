// 공통 레이아웃: 모든 페이지 위에 헤더/메뉴, 아래에 푸터
// <Outlet />자리에 주소에 맞는 페이지가 들어감
import { NavLink, Outlet } from "react-router-dom";
import Toast from "./Toast";

// NavLink는 현재 주소와 같으면 isActive가 true → 메뉴에 강조 표시
const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

const Layout = () => (
  <>
    <header className="header">
      <nav className="nav">
        <NavLink to="/" className="logo">
          📒 스터디 로그
        </NavLink>
        <div className="nav-menu">
          <NavLink to="/" end className={navClass}>
            홈
          </NavLink>
          <NavLink to="/studies" end className={navClass}>
            기록 목록
          </NavLink>
          <NavLink to="/studies/new" className={navClass}>
            새 기록
          </NavLink>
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

export default Layout;
