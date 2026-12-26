// 포스터 미리보기 + 내 사진으로 바꾸기
// props: title, type, image(지금 사진), onChange(새 사진을 부모에게 알려 주는 함수)
import { useState } from "react";
import { shrinkImage } from "../lib/image";
import Poster from "./Poster";

const PhotoField = ({ title, type, image, onChange }) => {
  const [error, setError] = useState("");

  const handleFile = async (event) => {
    const file = event.target.files[0];
    event.target.value = ""; // 같은 사진을 다시 골라도 반응하게 비움
    if (!file) return;
    setError("");
    try {
      onChange(await shrinkImage(file));
    } catch (err) {
      setError(err.message);
    }
  };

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
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
};

export default PhotoField;
