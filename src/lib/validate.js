// 폼 검사: 칸마다 에러 문구를 담은 객체를 돌려줌 (문제없으면 빈 객체)
import { REASON_MAX, REASON_MIN, SOURCE_MAX, TITLE_MAX } from "./constants";

export const validatePick = ({ title, image, imageSource, rating, moods, reason }) => {
  const errors = {};
  if (!title.trim()) errors.title = "제목을 입력하세요.";
  else if (title.trim().length > TITLE_MAX) errors.title = `제목은 ${TITLE_MAX}자 이하로 입력하세요.`;
  if (image && !imageSource.trim()) errors.imageSource = "사진을 어디서 가져왔는지 적어 주세요.";
  else if (imageSource.trim().length > SOURCE_MAX) errors.imageSource = `출처는 ${SOURCE_MAX}자 이하로 입력하세요.`;
  if (rating < 1) errors.rating = "별점을 선택하세요.";
  if (moods.length === 0) errors.moods = "언제 보면 좋은지 하나 이상 골라 주세요.";
  if (reason.trim().length < REASON_MIN) errors.reason = `추천 이유를 ${REASON_MIN}자 이상 입력하세요.`;
  else if (reason.trim().length > REASON_MAX) errors.reason = `추천 이유는 ${REASON_MAX}자 이하로 입력하세요.`;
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
