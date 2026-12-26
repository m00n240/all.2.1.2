// 기록 목록 (Grid)
// props: records(기록 배열) → map으로 카드 여러 개
import RecordCard from "./RecordCard";

const RecordList = ({ records }) => (
  <div className="card-grid">
    {records.map((record) => (
      <RecordCard key={record.id} record={record} />
    ))}
  </div>
);

export default RecordList;
