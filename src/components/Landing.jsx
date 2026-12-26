// 로그인 전 소개 화면. 저작권 때문에 진짜 포스터 대신 지어낸 제목의 표지를 씀
import { Link } from "react-router-dom";
import { MOODS } from "../lib/constants";
import Poster from "./Poster";

const SAMPLES = [
  { title: "비 오는 날의 정류장", type: "movie" },
  { title: "옆집 탐정은 고양이", type: "anime" },
  { title: "여름밤 세 시", type: "drama" },
  { title: "작은 책방의 규칙", type: "book" },
  { title: "퇴근하고 우주로", type: "webtoon" },
  { title: "골목 달리기왕", type: "comic" },
];

const Landing = () => (
  <>
    <section className="hero">
      <div>
        <h1>재밌게 봤는데,<br />왜 재밌었는지 까먹기 전에.</h1>
        <p>영화, 드라마, 책, 웹툰까지. 글을 안 써도 별점과 기분만 누르면 기록이 끝나요.</p>
        <div className="form-actions">
          <Link to="/signup" className="btn btn-primary">무료로 시작하기</Link>
          <Link to="/login" className="btn btn-outline">로그인</Link>
        </div>
      </div>
      <div className="shelf" aria-hidden="true">
        {SAMPLES.map((sample) => <Poster key={sample.title} {...sample} />)}
      </div>
    </section>

    <section className="features">
      <div>
        <h2>검색하면 포스터까지</h2>
        <p>제목을 찾아 고르면 포스터가 알아서 들어가요. 웹툰이나 내 사진은 직접 올릴 수 있어요.</p>
      </div>
      <div>
        <h2>기분은 스티커로</h2>
        <p className="feature-moods">{MOODS.slice(0, 6).map((mood) => mood.emoji).join(" ")}</p>
        <p>느낌만 골라도 나중에 그 기분이 떠올라요.</p>
      </div>
      <div>
        <h2>나만 보는 기록</h2>
        <p>기록은 내 계정에만 보여요. 쌓일수록 내 취향이 한눈에 보여요.</p>
      </div>
    </section>
  </>
);

export default Landing;
