// 라우팅: 주소마다 어떤 페이지를 보여 줄지 정하는 곳
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import PickDetailPage from "./pages/PickDetailPage";
import PickEditPage from "./pages/PickEditPage";
import PickListPage from "./pages/PickListPage";
import PickNewPage from "./pages/PickNewPage";
import SignupPage from "./pages/SignupPage";

const App = () => (
  <Routes>
    {/* Layout(헤더/메뉴) 안에 각 페이지가 들어감 */}
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/picks" element={<PickListPage />} />
      <Route path="/picks/:id" element={<PickDetailPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      {/* 보호 라우트: 로그인해야 들어갈 수 있는 페이지 */}
      <Route element={<ProtectedRoute />}>
        <Route path="/picks/new" element={<PickNewPage />} />
        <Route path="/picks/:id/edit" element={<PickEditPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
