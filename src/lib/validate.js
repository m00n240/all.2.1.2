// 폼 유효성 검사: 칸마다 에러 문구를 담은 객체를 돌려줌 (문제없으면 빈 객체)
export const validateStudy = ({ title, subject, content, minutes, studied_on }) => {
  const errors = {};
  if (!title.trim()) errors.title = "제목을 입력하세요.";
  else if (title.trim().length > 50) errors.title = "제목은 50자 이하로 입력하세요.";
  if (!subject) errors.subject = "과목을 선택하세요.";
  if (!content.trim()) errors.content = "공부한 내용을 입력하세요.";
  if (minutes === "" || Number(minutes) < 1) errors.minutes = "공부 시간을 1분 이상 입력하세요.";
  if (!studied_on) errors.studied_on = "날짜를 선택하세요.";
  return errors;
};

// 날짜를 "2026. 12. 20." 처럼 보여 줌
export const formatDate = (value) => new Date(value).toLocaleDateString("ko-KR");
