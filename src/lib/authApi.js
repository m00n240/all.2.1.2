// 로그인 함수 모음 (Firebase Auth와 통신하는 곳은 여기 한 곳뿐)
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";

// Firebase 에러 코드 → 사람이 읽을 수 있는 문장
const MESSAGES = {
  "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/user-not-found": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/wrong-password": "이메일 또는 비밀번호가 맞지 않습니다.",
  "auth/email-already-in-use": "이미 가입된 이메일입니다.",
  "auth/invalid-email": "이메일 형식이 올바르지 않습니다.",
  "auth/weak-password": "더 안전한 비밀번호를 입력하세요. (6자 이상)",
  "auth/too-many-requests": "시도가 너무 많습니다. 잠시 후 다시 시도하세요.",
  "auth/network-request-failed": "네트워크 연결을 확인하세요.",
  "auth/operation-not-allowed": "이메일 로그인이 꺼져 있습니다. (Firebase 콘솔 > Authentication 확인)",
  "auth/configuration-not-found": "이메일 로그인이 꺼져 있습니다. (Firebase 콘솔 > Authentication 확인)",
};

// 공통 실행기: 환경변수 확인 → 실행 → 실패하면 읽기 쉬운 에러로 바꿔서 던짐
const run = async (task) => {
  if (!auth) throw new Error("Firebase 환경변수가 설정되지 않았습니다. (.env 또는 배포 사이트 설정 확인)");
  try {
    return await task();
  } catch (error) {
    throw new Error(MESSAGES[error?.code] ?? "알 수 없는 오류가 발생했습니다. 다시 시도하세요.");
  }
};

export const signUp = (email, password) => run(() => createUserWithEmailAndPassword(auth, email, password));
export const logIn = (email, password) => run(() => signInWithEmailAndPassword(auth, email, password));
export const logOut = () => run(() => signOut(auth));

// 로그인 상태가 바뀔 때마다 callback(user 또는 null)을 부름. 돌려주는 함수를 부르면 지켜보기를 멈춤
export const watchUser = (callback) => {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};
