import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { GET } from "./api/works.js";

// 내 컴퓨터에서 npm run dev로 켰을 때도 /api/works가 되게 연결 (배포하면 Vercel이 대신 해 줌)
const localApi = {
  name: "local-api",
  configureServer(server) {
    server.middlewares.use("/api/works", async (req, res) => {
      const response = await GET(new Request(new URL(req.originalUrl, "http://localhost")));
      res.statusCode = response.status;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(await response.text());
    });
  },
};

export default defineConfig(({ mode }) => {
  // .env의 TMDB_KEY, KAKAO_KEY를 서버 쪽에서만 읽음 (VITE_가 안 붙어서 브라우저 코드에는 안 들어감)
  const env = loadEnv(mode, process.cwd(), "");
  process.env.TMDB_KEY ??= env.TMDB_KEY ?? "";
  process.env.KAKAO_KEY ??= env.KAKAO_KEY ?? "";

  return {
    plugins: [react(), localApi],
    build: { chunkSizeWarningLimit: 1000 }, // Firebase 라이브러리가 커서 경고 기준을 조금 올림
  };
});
