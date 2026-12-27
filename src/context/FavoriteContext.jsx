// 전역 상태(Context): 찜한 작품
// 작품 id만 모아서 이 브라우저(localStorage)에 저장 → 로그인하지 않아도 쓸 수 있고, 데이터베이스는 바꾸지 않음
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useToast } from "./ToastContext";

const STORAGE_KEY = "favorites";
const FavoriteContext = createContext(null);

// 저장해 둔 찜 목록 꺼내기 (없거나 깨졌으면 빈 배열)
const loadFavorites = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(loadFavorites); // 찜한 작품 id 배열
  const { showToast } = useToast();

  // 찜 목록이 바뀔 때마다 브라우저에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // 저장 공간을 쓸 수 없는 브라우저면 화면에서만 유지
    }
  }, [favorites]);

  // 이미 찜했으면 빼고, 아니면 맨 앞에 더함
  const toggleFavorite = useCallback(
    (id) => {
      const isOn = favorites.includes(id);
      setFavorites(isOn ? favorites.filter((item) => item !== id) : [id, ...favorites]);
      showToast(isOn ? "찜을 취소했어요." : "찜한 작품에 담았어요.");
    },
    [favorites, showToast]
  );

  const value = useMemo(() => ({ favorites, toggleFavorite }), [favorites, toggleFavorite]);

  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
};

export const useFavorites = () => useContext(FavoriteContext);
