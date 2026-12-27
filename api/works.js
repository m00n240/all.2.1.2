// 작품 검색 창구 (Vercel이 실행하는 작은 서버 함수)
// 브라우저 → /api/works → TMDB 순서로 물어봄
// 왜 필요한가: 브라우저 코드는 누구나 볼 수 있어서, 비밀 키를 이쪽(서버)에만 두려고
//
// 사용법: /api/works?type=movie&q=인터스텔라  (q가 없으면 인기작)
// 결과:   { works: [{ id, type, title, creator, year, image }] }

const POSTER = "https://image.tmdb.org/t/p/w500";
const ANIMATION = 16; // TMDB의 애니메이션 장르 번호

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

const isAnimation = (item) => item.genre_ids?.includes(ANIMATION);

// 종류마다 어디에 어떻게 물어볼지
const findWorks = async (type, q) => {
  if (type === "movie") {
    return q ? askTmdb("/search/movie", { query: q }) : askTmdb("/movie/popular", { region: "KR" });
  }
  if (type === "anime") {
    // 애니는 영화와 TV 양쪽에 있어서 둘 다 찾고(multi) 애니 장르만 남김
    return q
      ? (await askTmdb("/search/multi", { query: q })).filter(isAnimation)
      : askTmdb("/discover/tv", { with_genres: ANIMATION, with_original_language: "ja", sort_by: "popularity.desc" });
  }
  // 드라마: 인기작은 한국 드라마만 (애니메이션 16, 리얼리티 10764, 토크쇼 10767 장르는 뺌)
  return q
    ? (await askTmdb("/search/tv", { query: q })).filter((item) => !isAnimation(item))
    : askTmdb("/discover/tv", { with_origin_country: "KR", without_genres: "16,10764,10767", sort_by: "popularity.desc" });
};

// TMDB 결과 → 우리 사이트에서 쓰는 모양으로 맞춤
const toWork = (type) => (item) => ({
  id: `${type}-${item.id}`,
  type,
  title: item.title ?? item.name, // 영화는 title, TV는 name
  creator: "",
  year: (item.release_date ?? item.first_air_date ?? "").slice(0, 4),
  image: item.poster_path ? POSTER + item.poster_path : "",
});

const TYPES = ["movie", "drama", "anime"];

export async function GET(request) {
  const { searchParams } = new URL(request.url, "http://localhost");
  const type = searchParams.get("type");
  const q = (searchParams.get("q") ?? "").trim().slice(0, 50);
  if (!TYPES.includes(type)) return Response.json({ error: "검색할 수 없는 종류입니다." }, { status: 400 });

  try {
    const works = (await findWorks(type, q)).map(toWork(type));
    // 같은 검색은 1시간 동안 저장해 둔 결과를 씀 (TMDB에 덜 물어보려고)
    return Response.json({ works }, { headers: { "Cache-Control": "public, s-maxage=3600" } });
  } catch (error) {
    if (error.message === "NO_KEY") {
      return Response.json({ error: "작품 검색 키가 아직 등록되지 않았습니다. 직접 입력해 주세요." }, { status: 503 });
    }
    console.error(error);
    return Response.json({ error: "작품을 불러오지 못했습니다." }, { status: 502 });
  }
}
