// 기록 폼 검사: 칸마다 에러 문구를 담은 객체를 돌려줌 (문제없으면 빈 객체)
import { REVIEW_MAX, TITLE_MAX, TYPES } from "./constants";

// 오늘 날짜를 "2026-12-23" 형식으로 (내 컴퓨터 시간 기준)
export const today = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

export const validateRecord = ({ status, title, type, rating, review, watchedAt }) => {
  const errors = {};
  if (!title.trim()) errors.title = "제목을 입력하세요.";
  else if (title.trim().length > TITLE_MAX) errors.title = `제목은 ${TITLE_MAX}자 이하로 입력하세요.`;
  if (!TYPES.some((item) => item.value === type)) errors.type = "종류를 선택하세요.";
  if (review.trim().length > REVIEW_MAX) errors.review = `감상은 ${REVIEW_MAX}자 이하로 입력하세요.`;
  // 별점과 날짜는 감상을 끝낸 작품만 검사 ("보고 싶어요"는 아직 안 봤으니까)
  if (status === "done") {
    if (rating < 1 || rating > 5) errors.rating = "별점을 선택하세요.";
    if (watchedAt && watchedAt > today()) errors.watchedAt = "미래 날짜는 선택할 수 없습니다.";
  }
  return errors;
};

// 로그인/회원가입 폼 검사 (비밀번호 확인은 회원가입일 때만)
export const validateAuth = ({ email, password, confirm }, isSignup) => {
  const errors = {};
  if (!email.trim()) errors.email = "이메일을 입력하세요.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "이메일 형식이 올바르지 않습니다.";
  if (!password) errors.password = "비밀번호를 입력하세요.";
  else if (password.length < 6) errors.password = "비밀번호는 6자 이상 입력하세요.";
  if (isSignup && password !== confirm) errors.confirm = "비밀번호가 서로 다릅니다.";
  return errors;
};

export const formatDate = (millis) => new Date(millis).toLocaleDateString("ko-KR");
