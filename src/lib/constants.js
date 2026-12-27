// 여러 파일에서 같이 쓰는 값

// 사이트 이름: 여기만 바꾸면 화면 전체가 바뀜 (브라우저 탭 제목은 index.html에서)
export const SITE_NAME = "오늘 한편";
export const SLOGAN = "오늘의 기분에 딱 맞는 한 편.";

// 작품 종류: 저장할 때는 value(영어), 화면에는 label(한글)
export const TYPES = [
  { value: "movie", label: "영화" },
  { value: "drama", label: "드라마" },
  { value: "anime", label: "애니" },
];
export const getTypeLabel = (value) => TYPES.find((type) => type.value === value)?.label ?? "";

// 카드·상세에 쓰는 한 줄 정보: "영화 · 2019 · 코미디" (없는 값은 빼고 이어 붙임)
export const getPickMeta = ({ type, year, genre }) => [getTypeLabel(type), year, genre].filter(Boolean).join(" · ");

// 기분 (작품마다 1~2개)
export const MOODS = [
  { value: "laugh", label: "웃고 싶어", emoji: "🤣" },
  { value: "cry", label: "울고 싶어", emoji: "🥹" },
  { value: "rest", label: "힐링하고 싶어", emoji: "🍀" },
  { value: "flutter", label: "설레고 싶어", emoji: "💗" },
  { value: "chill", label: "소름 돋고 싶어", emoji: "😱" },
  { value: "binge", label: "몰입하고 싶어", emoji: "🔥" },
  { value: "stress", label: "스트레스 풀고 싶어", emoji: "💥" },
];
export const MOOD_MAX = 2;

// 목록 정렬 방법
export const SORTS = [
  { value: "latest", label: "최신순" },
  { value: "oldest", label: "오래된순" },
  { value: "title", label: "가나다순" },
];

export const TITLE_MAX = 100;
export const SOURCE_MAX = 100; // 사진 출처 최대 글자 수
export const GENRE_MAX = 30;
export const REASON_MAX = 100; // 추천하는 이유 최대 글자 수
export const INTRO_MIN = 10;
export const INTRO_MAX = 300; // 작품 소개 최대 글자 수

// 폼의 빈 값 (새 작품을 등록할 때 시작 값)
export const EMPTY_PICK = {
  type: "movie",
  title: "",
  creator: "", // 감독·작가 (선택)
  year: "", // 나온 해 (선택)
  genre: "", // 장르 (선택)
  image: "", // 직접 올린 사진
  imageSource: "", // 사진 출처 (사진이 있으면 필수)
  moods: [],
  reason: "", // 추천하는 이유 (선택)
  intro: "", // 작품 소개
};
