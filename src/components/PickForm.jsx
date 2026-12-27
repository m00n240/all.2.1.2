// 작품 등록/수정 폼 (추가 페이지와 수정 페이지가 같이 씀)
// props:
//   initialValues : 처음 값 (새 작품은 빈 값, 수정은 기존 값)
//   submitLabel   : 버튼 글자 ("등록하기" / "수정 저장")
//   onSubmit      : 검사를 통과하면 부를 함수 (Firebase에 저장, async)
//   onCancel      : 취소 버튼 함수
import { useState } from "react";
import { INTRO_MAX, MOOD_MAX, MOODS, REASON_MAX, TYPES } from "../lib/constants";
import { validatePick } from "../lib/validate";
import Button from "./Button";
import Input from "./Input";
import PhotoField from "./PhotoField";
import Select from "./Select";
import StickerPicker from "./StickerPicker";
import TextArea from "./TextArea";

const PickForm = ({ initialValues, submitLabel, onSubmit, onCancel }) => {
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
    if (submitted) setErrors(validatePick(next));
  };
  const handleChange = (event) => update(event.target.name, event.target.value);

  // 제출: 새로고침 막기 → 검사 → 통과하면 저장
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validatePick(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        creator: values.creator.trim(),
        imageSource: values.image ? values.imageSource.trim() : "", // 사진이 없으면 출처도 비움
        year: values.year.trim(),
        genre: values.genre.trim(),
        reason: values.reason.trim(),
        intro: values.intro.trim(),
      });
    } catch (err) {
      setSubmitError(err.message); // 실패하면 버튼 위에 실패 사실을 보여 줌
      setSubmitting(false);
    }
  };

  return (
    <form className="form pick-form" onSubmit={handleSubmit} noValidate>
      <div className="form">
        <PhotoField title={values.title} moods={values.moods} image={values.image} onChange={(image) => update("image", image)} />
        {values.image && <Input label="사진 출처" id="imageSource" name="imageSource" value={values.imageSource} onChange={handleChange} error={errors.imageSource} placeholder="예: 쇼박스 공식 포스터" />}
      </div>

      <div className="form">
        <Input label="제목" id="title" name="title" value={values.title} onChange={handleChange} error={errors.title} />
        <div className="field-row">
          <Select label="종류" id="type" name="type" options={TYPES} value={values.type} onChange={handleChange} />
          <Input label="감독·작가 (선택)" id="creator" name="creator" maxLength={100} value={values.creator} onChange={handleChange} />
        </div>
        <div className="field-row">
          <Input label="나온 해 (선택)" id="year" name="year" inputMode="numeric" value={values.year} onChange={handleChange} error={errors.year} placeholder="예: 2019" />
          <Input label="장르 (선택)" id="genre" name="genre" value={values.genre} onChange={handleChange} error={errors.genre} placeholder="예: 코미디" />
        </div>
        <StickerPicker label="어울리는 기분" options={MOODS} selected={values.moods} max={MOOD_MAX} onChange={(moods) => update("moods", moods)} error={errors.moods} />
        <TextArea label={`추천하는 이유 (선택, ${values.reason.length}/${REASON_MAX})`} id="reason" name="reason" rows="2" value={values.reason} onChange={handleChange} error={errors.reason} placeholder="어떤 날 보면 좋은지 한두 문장으로 적어 주세요" />
        <TextArea label={`작품 소개 (${values.intro.length}/${INTRO_MAX})`} id="intro" name="intro" rows="6" value={values.intro} onChange={handleChange} error={errors.intro} placeholder="어떤 이야기인지 짧게 소개해 주세요" />

        {submitError && <p className="form-error" role="alert">저장에 실패했습니다: {submitError}</p>}
        <div className="form-actions">
          <Button type="submit" loading={submitting}>{submitting ? "저장 중..." : submitLabel}</Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>취소</Button>
        </div>
      </div>
    </form>
  );
};

export default PickForm;
