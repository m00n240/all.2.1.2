// 포스터 미리보기 + 사진 넣기 (파일 고르기 또는 복사한 이미지를 Cmd+V로 붙여넣기)
// props: title, type, image(지금 사진), onChange(새 사진을 부모에게 알려 주는 함수)
import { useEffect, useState } from "react";
import { shrinkImage } from "../lib/image";
import Poster from "./Poster";

const PhotoField = ({ title, type, image, onChange }) => {
  const [error, setError] = useState("");

  const addPhoto = async (file) => {
    if (!file) return;
    setError("");
    try {
      onChange(await shrinkImage(file));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFile = (event) => {
    addPhoto(event.target.files[0]);
    event.target.value = ""; // 같은 사진을 다시 골라도 반응하게 비움
  };

  // 화면 어디서든 이미지를 붙여넣으면 사진으로 넣음 (글자를 붙여넣을 때는 이미지가 없으니 아무 일도 안 함)
  useEffect(() => {
    const handlePaste = (event) => addPhoto(event.clipboardData.files[0]);
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste); // 화면을 떠나면 그만 들음
  });

  return (
    <div className="photo-field">
      <Poster title={title} type={type} image={image} size="large" />
      <div className="photo-actions">
        <label className="btn btn-outline btn-small">
          {image ? "사진 바꾸기" : "사진 올리기"}
          <input type="file" accept="image/*" className="file-input" onChange={handleFile} />
        </label>
        {image && <button type="button" className="text-button" onClick={() => onChange("")}>사진 빼기</button>}
      </div>
      <p className="hint">이미지를 복사해서 붙여넣어도 돼요 (Cmd+V)</p>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
};

export default PhotoField;
