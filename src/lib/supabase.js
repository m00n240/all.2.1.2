// Supabase 연결 객체 만들기
// - URL과 Key는 코드에 직접 쓰지 않고 .env(환경변수)에서 읽음 → GitHub에 Key가 올라가지 않음
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 환경변수가 빠졌는지 확인 (배포할 때 등록을 잊으면 화면에 이유를 보여 주기 위해)
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : null;
