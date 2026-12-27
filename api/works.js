// 작품 검색 창구 (Vercel이 실행하는 작은 서버 함수)
// 브라우저 → /api/works → TMDB·카카오 순서로 물어봄
// 왜 필요한가: 브라우저 코드는 누구나 볼 수 있어서, 비밀 키를 이쪽(서버)에만 두려고
//
// 사용법: /api/works?type=movie&q=기생충  (q가 없으면 인기작)
// 결과:   { works: [{ id, type, title, creator, year, image }] }

const POSTER = "https://image.tmdb.org/t/p/w500";

// 만화는 인기작 목록을 주는 곳이 없어서, 보여 줄 제목을 직접 정해 둠
const COMIC_PICKS = ["슬램덩크", "원피스", "귀멸의 칼날", "주술회전", "진격의 거인", "하이큐", "체인소 맨", "명탐정 코난"];

// TMDB에 물어보기. 짧은 키(API 키)와 긴 키(액세스 토큰) 둘 다 쓸 수 있음
const askTmdb = async (path, params) => {
  const key = process.env.TMDB_KEY;
  if (!key) throw new Error("NO_KEY");
  const url = new URL(`https://api.themoviedb.org/3${path}`);
  url.search = new URLSearchParams({ language: "ko-KR", include_adult: "false", ...params });
  const isToken = key.length > 40;
  if (!isToken) url.searchParams.set("api_key", key);
  const response = await fetch(url, { headers: isToken ? { Authorization: `Bearer ${key}` } : {} });
  if (!response.ok) throw new Error(`TMDB ${response.status}`);
  return (await response.json()).results;
};

// 카카오 책 검색에 물어보기
const askKakao = async (query, size) => {
  const key = process.env.KAKAO_KEY;
  if (!key) throw new Error("NO_KEY");
  const url = new URL("https://dapi.kakao.com/v3/search/book");
  url.search = new URLSearchParams({ query, size, target: "title" });
  const response = await fetch(url, { headers: { Authorization: `KakaoAK ${key}` } });
  if (!response.ok) throw new Error(`KAKAO ${response.status}`);
  return (await response.json()).documents;
};

// 서로 다른 모양의 결과를 우리 사이트에서 쓰는 한 가지 모양으로 맞춤
const fromTmdb = (type) => (item) => ({
  id: `${type}-${item.id}`,
  type,
  title: item.title ?? item.name, // 영화는 title, 드라마는 name
  creator: "",
  year: (item.release_date ?? item.first_air_date ?? "").slice(0, 4),
  image: item.poster_path ? POSTER + item.poster_path : "",
});
const fromKakao = (item) => ({
  id: `comic-${item.isbn || item.url}`,
  type: "comic",
  title: item.title,
  creator: item.authors.join(", "),
  year: (item.datetime ?? "").slice(0, 4),
  image: item.thumbnail ?? "",
});

// 종류마다 어디에 어떻게 물어볼지
const findWorks = async (type, q) => {
  if (type === "movie") {
    const items = q ? await askTmdb("/search/movie", { query: q }) : await askTmdb("/movie/popular", { region: "KR" });
    return items.map(fromTmdb(type));
  }
  if (type === "drama") {
    // 인기작은 한국 드라마만 (애니메이션 16, 리얼리티 10764, 토크쇼 10767 장르는 뺌)
    const items = q
      ? await askTmdb("/search/tv", { query: q })
      : await askTmdb("/discover/tv", { with_origin_country: "KR", without_genres: "16,10764,10767", sort_by: "popularity.desc" });
    return items.map(fromTmdb(type));
  }
  // 만화
  const items = q ? await askKakao(q, 20) : (await Promise.all(COMIC_PICKS.map((title) => askKakao(title, 1)))).flat();
  return items.map(fromKakao);
};

const TYPES = ["movie", "drama", "comic"]; // 웹툰은 검색해 주는 곳이 없음

export async function GET(request) {
  const { searchParams } = new URL(request.url, "http://localhost");
  const type = searchParams.get("type");
  const q = (searchParams.get("q") ?? "").trim().slice(0, 50);
  if (!TYPES.includes(type)) return Response.json({ error: "검색할 수 없는 종류입니다." }, { status: 400 });

  try {
    const works = await findWorks(type, q);
    // 같은 검색은 1시간 동안 저장해 둔 결과를 씀 (TMDB·카카오에 덜 물어보려고)
    return Response.json({ works }, { headers: { "Cache-Control": "public, s-maxage=3600" } });
  } catch (error) {
    if (error.message === "NO_KEY") {
      return Response.json({ error: "작품 검색 키가 아직 등록되지 않았습니다. 직접 입력해 주세요." }, { status: 503 });
    }
    console.error(error);
    return Response.json({ error: "작품을 불러오지 못했습니다." }, { status: 502 });
  }
}
