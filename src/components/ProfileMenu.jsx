// 헤더 오른쪽 프로필: 누르면 이메일과 로그아웃이 있는 메뉴가 열림
// props: email(로그인한 이메일), onLogout(로그아웃 함수)
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";

const ProfileMenu = ({ email, onLogout }) => {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null); // 메뉴 전체 상자 (바깥을 눌렀는지 확인할 때 씀)

  // 메뉴가 열려 있을 때만: 바깥을 누르거나 Esc를 누르면 닫음
  useEffect(() => {
    if (!open) return;
    const handleClick = (event) => !boxRef.current.contains(event.target) && setOpen(false);
    const handleKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div className="profile" ref={boxRef}>
      <button type="button" className="profile-button" aria-label="내 메뉴" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="avatar" aria-hidden="true">{email[0].toUpperCase()}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <div className="profile-menu">
          <p>{email}</p>
          <button type="button" onClick={onLogout}><LogOut size={18} aria-hidden="true" /> 로그아웃</button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
