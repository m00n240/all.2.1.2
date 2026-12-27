// 시작점: React 앱을 index.html의 #root에 그림
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { FavoriteProvider } from "./context/FavoriteContext";
import { ToastProvider } from "./context/ToastContext";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Provider로 감싸면 모든 페이지에서 로그인 사용자·알림·찜(전역 상태)을 쓸 수 있음 */}
      <AuthProvider>
        <ToastProvider>
          <FavoriteProvider>
            <App />
          </FavoriteProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
