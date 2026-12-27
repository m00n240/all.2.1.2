// 공통 레이아웃: 모든 페이지 위에 헤더/메뉴, 아래에 푸터
// <Outlet /> 자리에 주소에 맞는 페이지가 들어감, 로그인하면 작품 등록과 프로필이 보임
import { useEffect } from "react";
import { Dices, Heart, LayoutGrid, Plus } from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { logOut } from "../lib/authApi";
import { SITE_NAME, SLOGAN } from "../lib/constants";
import ProfileMenu from "./ProfileMenu";
import Toast from "./Toast";

// NavLink는 현재 주소와 같으면 isActive가 true → 메뉴에 강조 표시
const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

const [LOGO_FRONT, LOGO_MARK] = SITE_NAME.split(" "); // "오늘" + 노란색 "한편"

const Layout = () => {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation(); // 지금 주소

  // 주소가 바뀌면 화면을 맨 위로 올림 (안 하면 전 페이지에서 내린 만큼 내려간 채로 열림)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
          <Link to="/" className="logo">{LOGO_FRONT} <mark>{LOGO_MARK}</mark></Link>
          <nav className="nav" aria-label="주요 메뉴">
            <NavLink to="/" end className={navClass}><Dices size={22} aria-hidden="true" />골라 줘</NavLink>
            <NavLink to="/picks" end className={navClass}><LayoutGrid size={22} aria-hidden="true" />전체 작품</NavLink>
            <NavLink to="/favorites" className={navClass}><Heart size={22} aria-hidden="true" />찜한 작품</NavLink>
          </nav>
          <div className="header-side">
            {/* 로그인 확인이 끝난 뒤에만 보여 줌 (깜빡임 방지) */}
            {!loading && !user && <Link to="/login" className="btn btn-outline btn-small">로그인</Link>}
            {!loading && user && (
              <>
                {/* 작품 등록은 관리용이라 로그인했을 때만 보임 */}
                <Link to="/picks/new" className="btn btn-outline btn-small register-button" aria-label="작품 등록"><Plus size={18} aria-hidden="true" /><span>작품 등록</span></Link>
                <ProfileMenu email={user.email} onLogout={handleLogout} />
              </>
            )}
          </div>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p><strong>{SITE_NAME}</strong> {SLOGAN}</p>
        <p>학습용 비상업 프로젝트입니다. 사진의 권리는 각 출처에 있습니다.</p>
        <p>© 2026 문지영 · 코디세이 미션 1-2</p>
      </footer>
      <Toast />
    </>
  );
};

export default Layout;
