// 로그인/회원가입 폼 (두 페이지가 같이 씀)
// props:
//   submitLabel  : 버튼 글자 ("로그인" / "회원가입")
//   loadingLabel : 진행 중 버튼 글자
//   isSignup     : 회원가입이면 비밀번호 확인 칸이 생김
//   onSubmit     : 검사를 통과하면 부를 함수 (email, password), async
import { useState } from "react";
import { validateAuth } from "../lib/validate";
import Button from "./Button";
import Input from "./Input";

const AuthForm = ({ submitLabel, loadingLabel, isSignup = false, onSubmit }) => {
  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (event) => {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    if (submitted) setErrors(validateAuth(next, isSignup));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateAuth(values, isSignup);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit(values.email.trim(), values.password);
    } catch (err) {
      setSubmitError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && <p className="form-error" role="alert">{submitError}</p>}
      <Input label="이메일" id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} placeholder="예: me@example.com" />
      <Input label="비밀번호 (6자 이상)" id="password" name="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} value={values.password} onChange={handleChange} error={errors.password} />
      {isSignup && (
        <Input label="비밀번호 확인" id="confirm" name="confirm" type="password" autoComplete="new-password" value={values.confirm} onChange={handleChange} error={errors.confirm} />
      )}
      <div className="form-actions">
        <Button type="submit" loading={submitting}>{submitting ? loadingLabel : submitLabel}</Button>
      </div>
    </form>
  );
};

export default AuthForm;
