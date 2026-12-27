// 작품의 기분 태그 (최대 2개)
// props: moods(기분 값 배열)
import { MOOD_MAX, MOODS } from "../lib/constants";

const MoodTags = ({ moods }) => (
  <ul className="mood-tags">
    {MOODS.filter((mood) => moods.includes(mood.value))
      .slice(0, MOOD_MAX)
      .map((mood) => (
        <li key={mood.value}><span aria-hidden="true">{mood.emoji}</span> {mood.label}</li>
      ))}
  </ul>
);

export default MoodTags;
