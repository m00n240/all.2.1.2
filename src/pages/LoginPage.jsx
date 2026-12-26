// 로그인 (/login): 로그인 성공 → user가 바뀜 → 원래 가려던 페이지로 이동
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { logIn } from "../lib/authApi";

const LoginPage = () => {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const from = location.state?.from; // ProtectedRoute가 넘겨준 원래 주소

  const handleLogin = async (email, password) => {
    await logIn(email, password); // 실패하면 에러가 AuthForm으로 전달됨
    showToast("로그인했어요.");
  };

  if (loading) return <Loading />;
  if (user) return <Navigate to={from ?? "/records"} replace />;

  return (
    <section className="narrow">
      <h1>로그인</h1>
      {from && <p className="auth-guide">로그인이 필요한 페이지예요. 로그인하면 바로 이어서 열려요.</p>}
      <AuthForm submitLabel="로그인" loadingLabel="로그인 중..." onSubmit={handleLogin} />
      <p className="auth-switch">아직 계정이 없나요? <Link to="/signup" state={location.state}>회원가입</Link></p>
    </section>
  );
};

export default LoginPage;
