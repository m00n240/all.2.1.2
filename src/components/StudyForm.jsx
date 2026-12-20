// 등록/수정 폼 (새 기록 페이지와 수정 페이지가 같이 씀)
// props:
//   initialValues : 처음 칸에 들어갈 값 (새 기록은 빈 값, 수정은 기존 값)
//   submitLabel   : 버튼 글자 ("등록하기" / "수정하기")
//   onSubmit      : 검사를 통과하면 부를 함수 (Supabase에 저장, async)
//   onCancel      : 취소 버튼 함수
import { useState } from "react";
import { SUBJECTS } from "../lib/constants";
import { formatDate, validateStudy } from "../lib/validate";
import Button from "./Button";
import Input from "./Input";
import Select from "./Select";
import TextArea from "./TextArea";

const StudyForm = ({ initialValues, submitLabel, onSubmit, onCancel }) => {
  // 폼 상태 (controlled input: 칸의 값 = state)
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false); // 한 번 제출을 눌렀는지
  const [submitting, setSubmitting] = useState(false); // 저장 중인지
  const [submitError, setSubmitError] = useState(""); // 저장 실패 문구

  // 입력할 때마다: 값 바꾸기 → (제출 후라면) 바로 다시 검사
  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validateStudy(next));
  };

  // 제출할 때: 새로고침 막기 → 검사 → 통과하면 저장
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateStudy(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return; // 에러가 있으면 저장하지 않음

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({
        title: values.title.trim(),
        subject: values.subject,
        content: values.content.trim(),
        minutes: Number(values.minutes),
        studied_on: values.studied_on,
      });
    } catch (err) {
      setSubmitError(err.message); // 실패하면 폼 위에 실패 사실을 보여 줌
      setSubmitting(false);
    }
  };

  return (
    <div className="form-layout">
      <form className="form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <p className="form-error" role="alert">
            저장에 실패했습니다: {submitError}
          </p>
        )}
        <Input label="제목" id="title" name="title" value={values.title} onChange={handleChange} error={errors.title} placeholder="예: useEffect 정리" />
        <Select label="과목" id="subject" name="subject" options={SUBJECTS} placeholder="과목 선택" value={values.subject} onChange={handleChange} error={errors.subject} />
        <div className="field-row">
          <Input label="공부 시간(분)" id="minutes" name="minutes" type="number" min="1" value={values.minutes} onChange={handleChange} error={errors.minutes} />
          <Input label="날짜" id="studied_on" name="studied_on" type="date" value={values.studied_on} onChange={handleChange} error={errors.studied_on} />
        </div>
        <TextArea label="공부한 내용" id="content" name="content" rows="6" value={values.content} onChange={handleChange} error={errors.content} placeholder="오늘 배운 것을 적어 보세요" />
        <div className="form-actions">
          <Button type="submit" loading={submitting}>
            {submitting ? "저장 중..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
            취소
          </Button>
        </div>
      </form>

      {/* 미리보기: 입력값(state)이 바뀌면 바로 다시 그려짐 */}
      <aside className="preview" aria-label="미리보기">
        <p className="preview-label">미리보기</p>
        <div className="card">
          <div className="card-link">
            <div className="card-top">
              <span className="badge">{values.subject || "과목"}</span>
              <span className="card-date">{values.studied_on ? formatDate(values.studied_on) : "날짜"}</span>
            </div>
            <h3 className="card-title">{values.title || "제목을 입력하세요"}</h3>
            <p className="card-content">{values.content || "공부한 내용이 여기에 보여요"}</p>
            <p className="card-meta">⏱ {values.minutes || 0}분</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default StudyForm;
