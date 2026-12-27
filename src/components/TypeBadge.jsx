// 작품 종류 배지
// props: type("movie", "drama" ...) → 종류마다 색이 다름
import { getTypeLabel } from "../lib/constants";

const TypeBadge = ({ type }) => <span className={`badge badge-${type}`}>{getTypeLabel(type)}</span>;

export default TypeBadge;
