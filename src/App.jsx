// 라우팅: 주소마다 어떤 페이지를 보여 줄지 정하는 곳
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RecordDetailPage from "./pages/RecordDetailPage";
import RecordEditPage from "./pages/RecordEditPage";
import RecordListPage from "./pages/RecordListPage";
import RecordNewPage from "./pages/RecordNewPage";

const App = () => (
  <Routes>
    {/* Layout(헤더/메뉴) 안에 각 페이지가 들어감 */}
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/records" element={<RecordListPage />} />
      <Route path="/records/new" element={<RecordNewPage />} />
      <Route path="/records/:id" element={<RecordDetailPage />} />
      <Route path="/records/:id/edit" element={<RecordEditPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default App;
