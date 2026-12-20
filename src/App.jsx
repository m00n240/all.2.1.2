// 라우팅: 주소마다 어떤 페이지를 보여 줄지 정하는 곳
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import StudyDetailPage from "./pages/StudyDetailPage";
import StudyEditPage from "./pages/StudyEditPage";
import StudyListPage from "./pages/StudyListPage";
import StudyNewPage from "./pages/StudyNewPage";

const App = () => (
  <Routes>
    {/* Layout(헤더/메뉴) 안에 각 페이지가 들어감 */}
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/studies" element={<StudyListPage />} />
      <Route path="/studies/new" element={<StudyNewPage />} />
      <Route path="/studies/:id" element={<StudyDetailPage />} />
      <Route path="/studies/:id/edit" element={<StudyEditPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
