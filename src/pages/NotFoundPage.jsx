// 잘못된 주소 (*): Not Found 페이지
import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <section className="state-box">
    <p className="notfound-code">404</p>
    <p className="state-title">페이지를 찾을 수 없습니다.</p>
    <Link to="/" className="btn btn-primary">홈으로 가기</Link>
  </section>
);

export default NotFoundPage;
