// 검색해서 고른 작품 → 폼에 채울 값으로 바꿈
import { EMPTY_RECORD, TITLE_MAX } from "./constants";
import { today } from "./validate";

export const toDraft = ({ type, title, creator, year, image }) => ({
  ...EMPTY_RECORD,
  type,
  title: title.slice(0, TITLE_MAX),
  creator: creator.slice(0, 100),
  year,
  image,
  watchedAt: today(),
});
