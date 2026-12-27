// 여러 파일에서 같이 쓰는 값

// 사이트 이름: 여기만 바꾸면 화면 전체가 바뀜 (브라우저 탭 제목은 index.html에서)
export const SITE_NAME = "추천소";

// 작품 종류: 저장할 때는 value(영어), 화면에는 label(한글)
export const TYPES = [
  { value: "movie", label: "영화" },
  { value: "drama", label: "드라마" },
  { value: "comic", label: "만화" },
  { value: "webtoon", label: "웹툰" }, // 검색해 주는 곳이 없어서 직접 입력
];
export const getTypeLabel = (value) => TYPES.find((type) => type.value === value)?.label ?? "";

// 이럴 때 추천해요 (1~2개)
export const MOODS = [
  { value: "cry", label: "울고 싶을 때", emoji: "😭" },
  { value: "laugh", label: "웃고 싶을 때", emoji: "🤣" },
  { value: "flutter", label: "설레고 싶을 때", emoji: "🥰" },
  { value: "chill", label: "소름 돋고 싶을 때", emoji: "😱" },
  { value: "rest", label: "편하게 쉬고 싶을 때", emoji: "🍀" },
  { value: "binge", label: "밤새 몰아보고 싶을 때", emoji: "🔥" },
];
export const MOOD_MAX = 2;

// 목록 정렬 방법
export const SORTS = [
  { value: "latest", label: "최신순" },
  { value: "rating", label: "별점 높은 순" },
];

export const TITLE_MAX = 100;
export const REASON_MIN = 5;
export const REASON_MAX = 200;

// 폼의 빈 값 (새 추천을 쓸 때 시작 값)
export const EMPTY_PICK = {
  type: "movie",
  title: "",
  creator: "", // 작가 (만화·웹툰, 선택)
  year: "",
  image: "", // 포스터 주소 또는 직접 올린 사진
  rating: 0, // 0 = 아직 안 고름
  moods: [],
  reason: "", // 추천 이유
};
