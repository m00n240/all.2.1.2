// 폼 검사: 칸마다 에러 문구를 담은 객체를 돌려줌 (문제없으면 빈 객체)
import { GENRE_MAX, INTRO_MAX, INTRO_MIN, REASON_MAX, SOURCE_MAX, TITLE_MAX } from "./constants";

export const validatePick = ({ title, year, genre, image, imageSource, moods, reason, intro }) => {
  const errors = {};
  if (!title.trim()) errors.title = "제목을 입력하세요.";
  else if (title.trim().length > TITLE_MAX) errors.title = `제목은 ${TITLE_MAX}자 이하로 입력하세요.`;
  if (year && !/^(19|20)\d{2}$/.test(year.trim())) errors.year = "연도는 2019처럼 숫자 4자리로 입력하세요.";
  if (genre.trim().length > GENRE_MAX) errors.genre = `장르는 ${GENRE_MAX}자 이하로 입력하세요.`;
  if (image && !imageSource.trim()) errors.imageSource = "사진을 어디서 가져왔는지 적어 주세요.";
  else if (imageSource.trim().length > SOURCE_MAX) errors.imageSource = `출처는 ${SOURCE_MAX}자 이하로 입력하세요.`;
  if (moods.length === 0) errors.moods = "어울리는 기분을 하나 이상 골라 주세요.";
  if (reason.trim().length > REASON_MAX) errors.reason = `추천하는 이유는 ${REASON_MAX}자 이하로 입력하세요.`;
  if (intro.trim().length < INTRO_MIN) errors.intro = `작품 소개를 ${INTRO_MIN}자 이상 입력하세요.`;
  else if (intro.trim().length > INTRO_MAX) errors.intro = `작품 소개는 ${INTRO_MAX}자 이하로 입력하세요.`;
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

