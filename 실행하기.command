#!/bin/bash
# 더블클릭하면 개발 서버를 켜고 브라우저로 사이트를 엽니다. 끄려면 이 창에서 Ctrl+C
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js(npm)가 설치되어 있지 않습니다. https://nodejs.org 에서 LTS 버전을 설치한 뒤 다시 실행하세요."
  read -n 1; exit 1
fi
[ -d node_modules ] || npm install
(sleep 4; open http://localhost:5173) &
npm run dev
