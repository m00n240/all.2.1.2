// 돋보기 아이콘이 있는 검색창
// props: value, onChange(글자를 부모에게 알려 주는 함수), placeholder
import { Search } from "lucide-react";

const SearchInput = ({ value, onChange, placeholder }) => (
  <div className="search">
    <Search size={20} aria-hidden="true" />
    <input type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
  </div>
);

export default SearchInput;
