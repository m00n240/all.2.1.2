// 여러 파일에서 같이 쓰는 값

// 사이트 이름: 여기만 바꾸면 화면 전체가 바뀜 (브라우저 탭 제목은 index.html에서)
export const SITE_NAME = "감상저장소";

// 작품 종류: 저장할 때는 value(영어), 화면에는 label(한글). verb는 "봤어요 / 읽었어요"
export const TYPES = [
  { value: "movie", label: "영화", verb: "봤어요" },
  { value: "drama", label: "드라마", verb: "봤어요" },
  { value: "anime", label: "애니", verb: "봤어요" },
  { value: "show", label: "예능", verb: "봤어요" },
  { value: "book", label: "책", verb: "읽었어요" },
  { value: "comic", label: "만화", verb: "읽었어요" },
  { value: "webtoon", label: "웹툰", verb: "읽었어요" },
];
export const getType = (value) => TYPES.find((type) => type.value === value) ?? TYPES[0];

// 웹툰은 검색해 주는 곳이 없어서 직접 입력만 가능
export const SEARCHABLE_TYPES = TYPES.filter((type) => type.value !== "webtoon");

// 기록 상태
export const STATUSES = [
  { value: "done", label: "감상 완료" },
  { value: "wish", label: "보고 싶어요" },
];

// 감정 스티커 (최대 3개)
export const MOODS = [
  { value: "cry", label: "울었어요", emoji: "😭" },
  { value: "laugh", label: "웃겼어요", emoji: "🤣" },
  { value: "flutter", label: "설렜어요", emoji: "🥰" },
  { value: "chill", label: "소름", emoji: "😱" },
  { value: "warm", label: "따뜻해요", emoji: "🫶" },
  { value: "think", label: "생각이 많아짐", emoji: "🤔" },
  { value: "angry", label: "화났어요", emoji: "😤" },
  { value: "healing", label: "힐링", emoji: "🍀" },
  { value: "dopamine", label: "도파민", emoji: "🔥" },
  { value: "sleepy", label: "졸렸어요", emoji: "😴" },
];
export const MOOD_MAX = 3;

// 좋았던 점 키워드 (최대 5개). 보는 것과 읽는 것이 다름
const WATCH_KEYWORDS = ["스토리", "연기", "연출", "영상미", "OST", "캐릭터", "대사", "반전", "결말", "몰입감"];
const READ_KEYWORDS = ["스토리", "문장", "그림체", "캐릭터", "세계관", "반전", "결말", "몰입감", "공감", "배울 점"];
export const getKeywords = (type) =>
  (getType(type).verb === "읽었어요" ? READ_KEYWORDS : WATCH_KEYWORDS).map((word) => ({ value: word, label: word }));
export const KEYWORD_MAX = 5;

// 빈칸 문장: ___ 자리에 단어만 넣으면 문장이 완성됨
export const SENTENCES = [
  "가장 기억나는 장면은 ___",
  "___ 때문에 끝까지 봤다",
  "보고 나서 ___ 생각이 났다",
  "___에게 추천하고 싶다",
  "아쉬운 점은 ___",
];

// 목록 정렬 방법
export const SORTS = [
  { value: "latest", label: "최신순" },
  { value: "rating", label: "별점 높은 순" },
  { value: "title", label: "제목순" },
];

export const TITLE_MAX = 100;
export const REVIEW_MAX = 300;

// 폼의 빈 값 (새 기록을 쓸 때 시작 값)
export const EMPTY_RECORD = {
  status: "done",
  type: "movie",
  title: "",
  creator: "", // 감독·작가 (선택)
  year: "",
  image: "", // 포스터 주소 또는 직접 올린 사진
  rating: 0, // 0 = 아직 안 고름
  moods: [],
  keywords: [],
  review: "",
  watchedAt: "", // 본 날짜 (선택, "2026-12-23" 형식)
};
