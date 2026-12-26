// 기록 추가/수정 폼 (추가 페이지와 수정 페이지가 같이 씀)
// props:
//   initialValues : 처음 값 (새 기록은 빈 값, 수정은 기존 값)
//   submitLabel   : 버튼 글자 ("기록하기" / "수정 저장")
//   onSubmit      : 검사를 통과하면 부를 함수 (Firebase에 저장, async)
//   onCancel      : 취소 버튼 함수
import { useState } from "react";
import { REVIEW_MAX, TYPES } from "../lib/constants";
import { today, validateRecord } from "../lib/validate";
import Button from "./Button";
import Input from "./Input";
import Select from "./Select";
import StarRating from "./StarRating";
import TextArea from "./TextArea";

const RecordForm = ({ initialValues, submitLabel, onSubmit, onCancel }) => {
  // 폼 상태 (controlled input: 칸의 값 = state)
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false); // 한 번 제출을 눌렀는지
  const [submitting, setSubmitting] = useState(false); // 저장 중인지
  const [submitError, setSubmitError] = useState(""); // 저장 실패 문구

  // 값 하나 바꾸기 → (제출 후라면) 바로 다시 검사
  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validateRecord(next));
  };
  const handleChange = (event) => update(event.target.name, event.target.value);

  // 제출: 새로고침 막기 → 검사 → 통과하면 저장
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateRecord(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({
        title: values.title.trim(),
        type: values.type,
        rating: values.rating,
        review: values.review.trim(),
        watchedAt: values.watchedAt,
      });
    } catch (err) {
      setSubmitError(err.message); // 실패하면 폼 위에 실패 사실을 보여 줌
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <p className="form-error" role="alert">
          저장에 실패했습니다: {submitError}
        </p>
      )}
      <Input label="제목" id="title" name="title" value={values.title} onChange={handleChange} error={errors.title} placeholder="예: 리틀 포레스트" />
      <div className="field-row">
        <Select label="종류" id="type" name="type" options={TYPES} placeholder="영화 / 책" value={values.type} onChange={handleChange} error={errors.type} />
        <Input label="본 날짜 (선택)" id="watchedAt" name="watchedAt" type="date" max={today()} value={values.watchedAt} onChange={handleChange} error={errors.watchedAt} />
      </div>
      <StarRating value={values.rating} onChange={(rating) => update("rating", rating)} size="lg" error={errors.rating} />
      <TextArea
        label={`한 줄 감상 (${values.review.length}/${REVIEW_MAX})`}
        id="review"
        name="review"
        rows="3"
        value={values.review}
        onChange={handleChange}
        error={errors.review}
        placeholder="예: 겨울에 보기 좋은 따뜻한 영화"
      />
      <div className="form-actions">
        <Button type="submit" loading={submitting}>
          {submitting ? "저장 중..." : submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
          취소
        </Button>
      </div>
    </form>
  );
};

export default RecordForm;
