// 전역 상태(Context): 밝은 화면 / 어두운 화면(영화관)
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const KEY = "theme";

// 지난번에 고른 화면을 기억해 둠 (브라우저 저장소를 못 쓰는 환경이면 그냥 밝은 화면)
const readTheme = () => {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(readTheme);

  // theme이 바뀌면 <html data-theme="dark">로 표시 → global.css의 색이 한꺼번에 바뀜
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // 저장하지 못해도 화면은 바뀌므로 넘어감
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme((now) => (now === "dark" ? "light" : "dark")) }),
    [theme]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
