// 작품 검색 (api/works.js에 물어봄). keyword가 비어 있으면 인기작·추천작을 받음
export const fetchWorks = async (type, keyword) => {
  const params = new URLSearchParams({ type });
  if (keyword) params.set("q", keyword);
  const response = await fetch(`/api/works?${params}`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.works) throw new Error(data.error ?? "작품을 불러오지 못했습니다.");
  return data.works;
};
