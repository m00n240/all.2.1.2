// 홈 (/): 로그인 전에는 소개 화면, 로그인 후에는 내 홈
import Landing from "../components/Landing";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";
import MyHomePage from "./MyHomePage";

const HomePage = () => {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  return user ? <MyHomePage /> : <Landing />;
};

export default HomePage;
