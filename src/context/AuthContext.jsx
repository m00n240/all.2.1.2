// 전역 상태(Context): 로그인한 사용자
// 어느 컴포넌트에서든 const { user, loading } = useAuth(); 로 로그인 상태를 알 수 있음 (보너스: 인증)
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { watchUser } from "../lib/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // 로그인한 사용자 또는 null
  const [loading, setLoading] = useState(true); // 로그인했는지 아직 확인 중인지 (새로고침 직후)

  // 화면이 처음 나타날 때 한 번 지켜보기 시작 → 로그인/로그아웃할 때마다 user가 바뀜
  // return한 함수(정리 함수)는 화면이 사라질 때 지켜보기를 멈춤
  useEffect(
    () =>
      watchUser((nextUser) => {
        setUser(nextUser);
        setLoading(false);
      }),
    []
  );

  const value = useMemo(() => ({ user, loading }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
