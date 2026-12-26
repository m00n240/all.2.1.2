// 여러 파일에서 같이 쓰는 값

// 기록 종류: 저장할 때는 value(영어), 화면에는 label(한글)
export const TYPES = [
  { value: "movie", label: "영화" },
  { value: "book", label: "책" },
];
export const getTypeLabel = (value) => TYPES.find((type) => type.value === value)?.label ?? "";

// 목록 정렬 방법
export const SORTS = [
  { value: "latest", label: "최신순" },
  { value: "rating", label: "별점 높은 순" },
];

export const TITLE_MAX = 50; // 제목 최대 글자 수
export const REVIEW_MAX = 100; // 감상 최대 글자 수

// 폼의 빈 값 (새 기록을 쓸 때 시작 값)
export const EMPTY_RECORD = {
  title: "",
  type: "",
  rating: 0, // 0 = 아직 안 고름
  review: "",
  watchedAt: "", // 본 날짜 (선택, "2026-12-23" 형식)
};
