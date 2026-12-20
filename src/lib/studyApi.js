// 공부 기록 CRUD 함수 모음 (Supabase 원격 데이터와 통신하는 곳은 여기 한 곳뿐)
// 화면(컴포넌트)은 이 함수들만 부르고, Supabase 사용법은 몰라도 되게 분리
import { supabase, isSupabaseConfigured } from "./supabase";

const TABLE = "studies";

// Supabase가 준 에러를 사람이 읽을 수 있는 문장으로 바꿈
const toError = (error) => {
  if (!isSupabaseConfigured) {
    return new Error("Supabase 환경변수가 설정되지 않았습니다. (.env 또는 배포 사이트 설정 확인)");
  }
  if (error?.message?.includes("Failed to fetch")) {
    return new Error("네트워크 연결을 확인하세요.");
  }
  return new Error(error?.message || "알 수 없는 오류가 발생했습니다.");
};

// 공통: 환경변수가 없으면 바로 에러
const ensureClient = () => {
  if (!supabase) throw toError();
};

// 목록 조회 (최근 공부한 날짜 순)
export const fetchStudies = async () => {
  ensureClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("studied_on", { ascending: false })
    .order("id", { ascending: false });
  if (error) throw toError(error);
  return data;
};

// 상세 조회 (id 하나)
export const fetchStudy = async (id) => {
  ensureClient();
  const { data, error } = await supabase.from(TABLE).select("*").eq("id", id).maybeSingle();
  if (error) throw toError(error);
  return data; // 없으면 null
};

// 등록
export const createStudy = async (study) => {
  ensureClient();
  const { data, error } = await supabase.from(TABLE).insert(study).select().single();
  if (error) throw toError(error);
  return data;
};

// 수정
export const updateStudy = async (id, study) => {
  ensureClient();
  const { data, error } = await supabase.from(TABLE).update(study).eq("id", id).select().single();
  if (error) throw toError(error);
  return data;
};

// 삭제
export const deleteStudy = async (id) => {
  ensureClient();
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw toError(error);
};
