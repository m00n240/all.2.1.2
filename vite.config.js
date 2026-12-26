import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite 설정: React(JSX)를 쓸 수 있게 플러그인 연결
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000, // Firebase 라이브러리가 커서 경고 기준을 조금 올림
  },
});
