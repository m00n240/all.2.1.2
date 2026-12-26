// 회원가입 (/signup): 가입 성공 → Firebase가 자동으로 로그인까지 해 줌 → 원래 가려던 페이지로 이동
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { signUp } from "../lib/authApi";

const SignupPage = () => {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();

  const handleSignup = async (email, password) => {
    await signUp(email, password);
    showToast("가입했어요. 반가워요!");
  };

  if (loading) return <Loading />;
  if (user) return <Navigate to={location.state?.from ?? "/records"} replace />;

  return (
    <section className="narrow">
      <h1>회원가입</h1>
      <AuthForm submitLabel="회원가입" loadingLabel="가입 중..." isSignup onSubmit={handleSignup} />
      <p className="auth-switch">이미 계정이 있나요? <Link to="/login" state={location.state}>로그인</Link></p>
    </section>
  );
};

export default SignupPage;
