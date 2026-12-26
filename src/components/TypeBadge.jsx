// 작품 종류 배지
// props: type("movie", "book" ...) → 종류마다 색이 다름
import { getType } from "../lib/constants";

const TypeBadge = ({ type }) => <span className={`badge badge-${type}`}>{getType(type).label}</span>;

export default TypeBadge;
