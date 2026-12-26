// 취향 통계 계산 (화면과 상관없는 순수한 계산만)

// 목록에서 값이 몇 번씩 나왔는지 세고, 많은 순으로 정렬: ["a","b","a"] → [["a", 2], ["b", 1]]
export const countBy = (values) => {
  const counts = {};
  values.forEach((value) => {
    counts[value] = (counts[value] ?? 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};

export const getStats = (records) => {
  const done = records.filter((record) => record.status === "done");
  const year = String(new Date().getFullYear());
  const months = Array(12).fill(0); // 1월~12월 칸
  done.forEach(({ watchedAt }) => {
    if (watchedAt?.startsWith(year)) months[Number(watchedAt.slice(5, 7)) - 1] += 1;
  });

  return {
    year,
    total: done.length,
    wish: records.length - done.length,
    average: done.length ? (done.reduce((sum, record) => sum + record.rating, 0) / done.length).toFixed(1) : "0.0",
    types: countBy(done.map((record) => record.type)),
    moods: countBy(done.flatMap((record) => record.moods)), // flatMap: 배열 속 배열을 한 줄로 펴기
    keywords: countBy(done.flatMap((record) => record.keywords)).slice(0, 5),
    months,
  };
};
