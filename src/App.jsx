// 라우팅: 주소마다 어떤 페이지를 보여 줄지 정하는 곳
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import DiscoverPage from "./pages/DiscoverPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RecordDetailPage from "./pages/RecordDetailPage";
import RecordEditPage from "./pages/RecordEditPage";
import RecordListPage from "./pages/RecordListPage";
import RecordNewPage from "./pages/RecordNewPage";
import SignupPage from "./pages/SignupPage";
import StatsPage from "./pages/StatsPage";

const App = () => (
  <Routes>
    {/* Layout(헤더/메뉴) 안에 각 페이지가 들어감 */}
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      {/* 보호 라우트: 로그인해야 들어갈 수 있는 페이지 */}
      <Route element={<ProtectedRoute />}>
        <Route path="/records" element={<RecordListPage />} />
        <Route path="/records/new" element={<RecordNewPage />} />
        <Route path="/records/:id" element={<RecordDetailPage />} />
        <Route path="/records/:id/edit" element={<RecordEditPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
