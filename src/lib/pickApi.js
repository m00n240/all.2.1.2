// 추천 CRUD 함수 모음 (Firestore와 통신하는 곳은 여기 한 곳뿐)
// 화면(컴포넌트)은 이 함수들만 부르고, Firestore 사용법은 몰라도 되게 분리
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";

const COLLECTION = "picks";

// Firebase 에러를 사람이 읽을 수 있는 문장으로 바꿈
const toError = (error) => {
  if (!isFirebaseConfigured) {
    return new Error("Firebase 환경변수가 설정되지 않았습니다. (.env 또는 배포 사이트 설정 확인)");
  }
  if (error?.code === "permission-denied") return new Error("권한이 없습니다. 내가 쓴 추천인지 확인하세요.");
  if (error?.code === "unavailable") return new Error("네트워크 연결을 확인하세요.");
  return new Error("알 수 없는 오류가 발생했습니다.");
};

// Firestore 문서 → 화면에서 쓰기 쉬운 객체 { id, ...데이터 }
const toPick = (snapshot) => {
  const data = snapshot.data();
  return { id: snapshot.id, ...data, createdAt: data.createdAt?.toMillis?.() ?? Date.now() };
};

// 공통 실행기: 환경변수 확인 → 실행 → 실패하면 읽기 쉬운 에러로 바꿔서 던짐
const run = async (task) => {
  if (!db) throw toError();
  try {
    return await task();
  } catch (error) {
    console.error(error);
    throw toError(error);
  }
};

// 목록 조회: 모든 사람의 추천을 최근에 쓴 순으로 100개까지
export const fetchPicks = () =>
  run(async () => {
    const snapshot = await getDocs(query(collection(db, COLLECTION), orderBy("createdAt", "desc"), limit(100)));
    return snapshot.docs.map(toPick);
  });

// 상세 조회 (없으면 null)
export const fetchPick = (id) =>
  run(async () => {
    const snapshot = await getDoc(doc(db, COLLECTION, id));
    return snapshot.exists() ? toPick(snapshot) : null;
  });

// 등록: 누가 썼는지(uid)를 같이 저장 → 새 문서 id를 돌려줌
export const createPick = (uid, pick) =>
  run(async () => {
    const ref = await addDoc(collection(db, COLLECTION), {
      ...pick,
      uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  });

// 수정
export const updatePick = (id, pick) =>
  run(() => updateDoc(doc(db, COLLECTION, id), { ...pick, updatedAt: serverTimestamp() }));

// 삭제
export const deletePick = (id) => run(() => deleteDoc(doc(db, COLLECTION, id)));
