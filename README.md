# 감상저장소 (코디세이 미션 1-2)

영화, 드라마, 애니, 예능, 책, 만화, 웹툰을 보고 나서 **별점과 기분 스티커만 눌러도 기록이 남는** React SPA입니다.
기록은 Firebase(Firestore)에 저장되어 **등록·조회·수정·삭제(CRUD)** 할 수 있고, 내 기록은 나만 볼 수 있습니다.

- 배포 URL: https://all-2-1-2.vercel.app
- 저장소: https://github.com/m00n240/all.2.1.2

---

## 1. 주요 기능

1. **작품 검색:** 제목을 검색해서 고르면 포스터와 제목이 자동으로 들어감 (웹툰은 직접 입력)
2. **쉬운 기록:** 별점, 기분 스티커(최대 3개), 좋았던 점 키워드(최대 5개), 빈칸 문장. 글은 선택
3. **내 사진:** 포스터 대신 내 사진을 올릴 수 있음
4. **보고 싶어요:** 아직 안 본 작품을 담아 두고, 본 뒤에 감상 완료로 바꿈
5. **추천작:** 많이 찾는 작품을 보고 바로 담기
6. **내 취향:** 많이 본 종류, 자주 느낀 기분, 달마다 본 개수
7. **로그인, 밝은 화면/어두운 화면**

---

## 2. 기술 스택

- **React 18** (Vite), **React Router v6**
- **Firebase Cloud Firestore** (데이터), **Firebase Authentication** (이메일 로그인)
- **Vercel** (배포, 검색 키를 숨기는 작은 서버 함수 `api/works.js`)
- **TMDB API** (영화·드라마·애니·예능 정보), **카카오 책 검색 API** (책·만화 정보)
- **JavaScript**, **순수 CSS** (CSS 변수)

---

## 3. 로컬 실행 방법

```bash
# 1) 저장소 받기
git clone https://github.com/m00n240/all.2.1.2.git
cd all.2.1.2

# 2) 패키지 설치
npm install

# 3) 환경변수 파일 만들기 (.env.example을 복사한 뒤 값 채우기)
cp .env.example .env

# 4) 개발 서버 실행 → http://localhost:5173
npm run dev

# (배포용 빌드)
npm run build
```

**환경변수 8개** (배포할 때는 Vercel의 Environment Variables에 똑같이 등록)

- `VITE_FIREBASE_...` 6개: Firebase 콘솔 → 프로젝트 설정 → 내 앱 → `firebaseConfig`
- `TMDB_KEY`: TMDB 계정 설정 → API
- `KAKAO_KEY`: 카카오 디벨로퍼스 → 앱 → REST API 키

`TMDB_KEY`와 `KAKAO_KEY`는 비밀 키라서 `VITE_`를 붙이지 않습니다. `VITE_`가 붙은 값은 브라우저 코드에 들어가 누구나 볼 수 있기 때문입니다. 두 키가 없어도 직접 입력으로 기록할 수 있습니다.

**Firebase 콘솔 설정**
- Authentication → 로그인 방법에서 **이메일/비밀번호** 켜기
- Firestore → 규칙 탭에 `firestore.rules` 내용을 붙여 넣고 게시

---

## 4. 라우트 (10개)

- `/` 홈 (로그인 전: 소개, 로그인 후: 최근 기록)
- `/login` 로그인, `/signup` 회원가입
- `/records` 내 기록 (로그인 필요)
- `/records/new` 기록하기 (로그인 필요)
- `/records/:id` 기록 상세 (로그인 필요)
- `/records/:id/edit` 기록 수정 (로그인 필요)
- `/discover` 추천작 (로그인 필요)
- `/stats` 내 취향 (로그인 필요)
- `*` Not Found

---

## 5. 폴더 구조

```
api/works.js     ← 작품 검색 서버 함수 (비밀 키를 숨기는 창구)
src/
├── main.jsx     ← 시작점 (Provider로 감쌈)
├── App.jsx      ← 라우트 정의
├── pages/       ← 라우트 단위 화면 (주소 1개 = 페이지 1개)
├── components/  ← 재사용 UI 컴포넌트
├── hooks/       ← useRecords(목록), useRecord(상세), useWorks(작품 검색)
├── lib/         ← recordApi(CRUD), authApi(로그인), workApi(검색), validate(검사),
│                  stats(통계 계산), image(사진 줄이기), draft, constants, firebase
├── context/     ← 전역 상태: AuthContext, ToastContext, ThemeContext
└── styles/global.css
```

**나눈 기준**
- **pages:** 데이터를 불러오고 상태를 가진 화면
- **components:** 받은 props대로 그리는 조각. 여러 페이지에서 다시 씀
- **hooks:** "데이터 요청 + 로딩/에러 상태"를 페이지 밖으로 꺼낸 것
- **lib:** 화면과 상관없는 함수. Firebase와 통신하는 코드는 `recordApi.js`와 `authApi.js`에만 있음

---

## 6. 주요 재사용 컴포넌트

- `Button`, `Input`, `TextArea`, `Select`, `ChipGroup`(하나 고르기), `StickerPicker`(여러 개 고르기)
- `Loading`, `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 모든 페이지가 같이 씀
- `Poster`(사진이 없으면 색 표지), `StarRating`(고르기/보기 겸용), `TypeBadge`
- `RecordCard`, `RecordList`, `RecordForm`(추가·수정 공용), `PhotoField`, `SentenceHelper`
- `WorkGrid`(검색 결과·추천작 공용), `WorkPicker`, `StatBars`, `AuthForm`(로그인·회원가입 공용)

---

## 7. 상태 관리

- **폼 입력 (controlled input):** `RecordForm`의 `values` state
- **상태 끌어올리기:** 별점과 스티커 값은 `RecordForm`이 가지고, `StarRating`과 `StickerPicker`에는 값과 `onChange`만 내려 줌
- **목록·상세·검색 데이터 + 로딩/에러:** 커스텀 훅 `useRecords()`, `useRecord(id)`, `useWorks(type, keyword)`
- **전역 상태:** 로그인 사용자, 알림, 화면 테마

### useEffect와 데이터 요청

- `useRecords()`: 화면이 처음 나타날 때와 로그인한 사람(`uid`)이 바뀔 때 요청
- `useRecord(id)`: 주소의 `id`가 바뀔 때 요청
- `useWorks(type, keyword)`: 종류나 검색어가 바뀔 때 요청. 글자를 멈춘 뒤 0.4초 기다리고, 늦게 온 옛날 결과는 정리 함수로 버림

---

## 8. 이벤트 → 상태 → 렌더링 흐름

1. **별 클릭** → `rating` 변경 → 그 개수만큼 별이 채워짐
2. **스티커 클릭** → `moods` 배열 변경 → 노란색으로 바뀌고 개수(1/3)가 바뀜
3. **빈칸 문장 넣기** → `review` 변경 → 감상 칸에 문장이 들어가고 글자 수가 바뀜
4. **종류·정렬·검색 변경** → `useMemo`로 거른 목록이 다시 그려짐
5. **저장 성공** → 알림 표시 + 상세로 이동
6. **어둡게 보기 클릭** → `theme` 변경 → 전체 색이 바뀜

---

## 9. 보너스

- **전역 상태:** `AuthContext`(로그인 사용자), `ToastContext`(알림), `ThemeContext`(테마)
- **메모이제이션:** `useMemo`(필터·정렬, 통계), `useCallback`(reload), `React.memo`(`RecordCard`)
- **인증:** Firebase Auth 로그인, `ProtectedRoute`로 보호 라우트. `firestore.rules`에서도 내 기록만 읽고 쓰게 막음

---

## 10. 데이터 출처

- This product uses the TMDB API but is not endorsed or certified by TMDB.
- 책 정보: 카카오(다음) 책 검색. 비상업용 학습 프로젝트입니다.
