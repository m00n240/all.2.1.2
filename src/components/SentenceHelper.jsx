// 빈칸 문장 도우미: 문장을 고르고 빈칸만 채우면 감상 글에 넣어 줌
// props: onAdd(완성된 문장을 부모에게 알려 주는 함수)
import { useState } from "react";
import { SENTENCES } from "../lib/constants";
import Button from "./Button";

const SentenceHelper = ({ onAdd }) => {
  const [sentence, setSentence] = useState(""); // 고른 문장
  const [word, setWord] = useState(""); // 빈칸에 쓴 단어

  const handleAdd = () => {
    if (!word.trim()) return;
    onAdd(sentence.replace("___", word.trim()));
    setSentence("");
    setWord("");
  };
  // 폼 안에 있어서, 엔터를 누르면 기록이 저장돼 버리는 것을 막고 문장만 넣음
  const handleKeyDown = (event) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return; // isComposing: 한글을 아직 조합하는 중
    event.preventDefault();
    handleAdd();
  };

  const [before, after] = sentence.split("___");
  return (
    <div className="field">
      <span className="field-label">글이 막막하면 문장을 골라 빈칸만 채워 보세요</span>
      <div className="stickers">
        {SENTENCES.map((item) => (
          <button key={item} type="button" className={item === sentence ? "sticker on" : "sticker"} aria-pressed={item === sentence} onClick={() => setSentence(item)}>
            {item.replace("___", "○○")}
          </button>
        ))}
      </div>
      {sentence && (
        <div className="sentence-row">
          <span>{before}</span>
          <input aria-label="빈칸에 넣을 말" value={word} maxLength={40} autoFocus onChange={(event) => setWord(event.target.value)} onKeyDown={handleKeyDown} />
          <span>{after}</span>
          <Button type="button" variant="outline" onClick={handleAdd} disabled={!word.trim()}>글에 넣기</Button>
        </div>
      )}
    </div>
  );
};

export default SentenceHelper;
