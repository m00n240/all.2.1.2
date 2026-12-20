// 여러 파일에서 같이 쓰는 값
export const SUBJECTS = ["HTML", "CSS", "JavaScript", "React", "Python", "Java", "기타"];

// 폼의 빈 값 (새 기록을 쓸 때 시작 값)
export const EMPTY_STUDY = {
  title: "",
  subject: "",
  content: "",
  minutes: "",
  studied_on: new Date().toISOString().slice(0, 10), // 오늘 날짜 (YYYY-MM-DD)
};
