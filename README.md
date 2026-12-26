# 🎬📚 봤어요 · 영화·책 한 줄 기록 (코디세이 미션 1-2)

영화와 책을 보고 나서 **별점과 한 줄 감상**을 남기는 React SPA입니다.
기록은 Firebase(Firestore)에 저장되어 **등록·조회·수정·삭제(CRUD)** 할 수 있습니다.

이 미션의 목표는 화면을 예쁘게 만드는 것보다 **"사용자 이벤트 → 상태 변화 → 렌더링 변화"** 흐름과 **컴포넌트 구조·데이터 흐름**을 React로 직접 구현하는 것입니다. 그래서 기능은 한 가지(기록)로 좁히고, 그 흐름을 분명하게 보여 주는 데 집중했습니다.

- 배포 URL: https://all-2-1-2.vercel.app
- 저장소: https://github.com/m00n240/all.2.1.2

---

## 1. 주요 기능

1. **기록 남기기:** 제목, 종류(영화/책), 별점(1~5), 한 줄 감상, 본 날짜(선택)
2. **기록 목록:** 종류 필터, 별점 필터, 정렬(최신순/별점 높은 순), 제목 검색
3. **기록 상세:** 수정, 삭제(한 번 더 확인)
4. **홈:** 전체·영화·책 개수와 평균 별점, 최근 기록 3개
5. **로그인:** 이메일로 회원가입·로그인·로그아웃. 보는 것은 누구나, 등록·수정·삭제는 로그인한 사람만

---

## 2. 기술 스택

- **React 18** (Vite로 생성·빌드)
- **React Router v6**: 라우팅
- **Firebase Cloud Firestore**: 원격 데이터베이스 (`firebase` SDK)
- **Firebase Authentication**: 이메일·비밀번호 로그인
- **JavaScript**, **순수 CSS** (CSS 변수)
- **Vercel**: 배포

---

## 3. 로컬 실행 방법

```bash
# 1) 저장소 받기
git clone https://github.com/m00n240/all.2.1.2.git
cd all.2.1.2

# 2) 패키지 설치
npm install

# 3) 환경변수 파일 만들기 (.env.example을 복사한 뒤 Firebase 값 채우기)
cp .env.example .env

# 4) 개발 서버 실행 → http://localhost:5173
npm run dev

# (배포용 빌드)
npm run build
```

`.env`에 넣는 값 (Firebase 콘솔 → 프로젝트 설정 → 내 앱 → 웹 앱의 `firebaseConfig`):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

- `.env`는 `.gitignore`에 들어 있어서 GitHub에 올라가지 않습니다.
- 배포할 때는 Vercel 대시보드의 **Environment Variables**에 같은 6개 값을 등록합니다.
- Firebase 콘솔 → Authentication → 로그인 방법에서 **이메일/비밀번호**를 켭니다.
- Firestore 보안 규칙은 `firestore.rules` 내용을 Firebase 콘솔 → Firestore → 규칙 탭에 붙여 넣습니다.

### 저장되는 데이터 (Firestore `records` 컬렉션)

```js
{
  title: "리틀 포레스트",          // 제목 (필수, 50자 이하)
  type: "movie",                  // 종류: "movie" 또는 "book" (필수)
  rating: 5,                      // 별점 1~5 (필수)
  review: "겨울에 보기 좋은 영화",  // 한 줄 감상 (필수, 2~100자)
  watchedAt: "2026-12-01",        // 본 날짜 (선택, 미래 날짜 불가)
  createdAt, updatedAt            // 서버 시간
}
```

---

## 4. 라우트 (8개)

- `/` 홈: 소개, 숫자 요약, 최근 기록 3개
- `/records` 기록 목록: 종류·별점 필터, 정렬, 검색
- `/records/new` 새 기록 (로그인 필요)
- `/records/:id` 기록 상세: 주소의 id로 Firestore 문서 조회, 수정·삭제
- `/records/:id/edit` 기록 수정 (로그인 필요)
- `/login` 로그인, `/signup` 회원가입
- `*` Not Found

모든 페이지는 공통 레이아웃(`Layout`: 헤더·메뉴·푸터) 안에 들어가고, 메뉴(기록 목록 / 새 기록 / 로그인·로그아웃)로 이동합니다. `vercel.json`의 rewrites 설정으로 배포 환경에서 `/records/abc` 같은 주소로 바로 들어가도 페이지가 열립니다.

---

## 5. 폴더 구조

```
src/
├── main.jsx              ← 시작점 (BrowserRouter, AuthProvider, ToastProvider로 감쌈)
├── App.jsx               ← 라우트 정의
├── pages/                ← 라우트 단위 화면 (주소 1개 = 페이지 1개)
│   ├── HomePage.jsx
│   ├── RecordListPage.jsx  RecordDetailPage.jsx  RecordNewPage.jsx  RecordEditPage.jsx
│   ├── LoginPage.jsx  SignupPage.jsx
│   └── NotFoundPage.jsx
├── components/           ← 재사용 UI 컴포넌트
│   ├── Layout.jsx  Toast.jsx  ProtectedRoute.jsx
│   ├── Button.jsx  Input.jsx  TextArea.jsx  Select.jsx  ChipGroup.jsx
│   ├── Loading.jsx  ErrorState.jsx  EmptyState.jsx
│   ├── StarRating.jsx  TypeBadge.jsx
│   └── RecordCard.jsx  RecordList.jsx  RecordForm.jsx  AuthForm.jsx
├── hooks/                ← 커스텀 훅 (데이터 조회 + 로딩/에러 상태)
│   ├── useRecords.js     ← 목록
│   └── useRecord.js      ← 상세 (id)
├── lib/                  ← Firebase 연결, CRUD 함수, 검사 함수, 상수
│   ├── firebase.js  recordApi.js  authApi.js  validate.js  constants.js
├── context/
│   ├── AuthContext.jsx   ← 전역 로그인 사용자 상태 (보너스)
│   └── ToastContext.jsx  ← 전역 알림 상태 (보너스)
└── styles/global.css
```

**나눈 기준**
- **pages:** 주소마다 하나. 데이터를 불러오고 상태를 가진 컴포넌트입니다.
- **components:** 받은 props대로 그리는 UI 조각입니다. 여러 페이지에서 다시 씁니다.
- **hooks:** "데이터 요청 + 로딩/에러 상태" 로직을 페이지 밖으로 꺼냈습니다.
- **lib:** Firebase와 통신하는 코드는 `recordApi.js`(데이터)와 `authApi.js`(로그인)에만 있습니다. 페이지는 Firestore 사용법을 몰라도 됩니다.

---

## 6. 재사용 컴포넌트 (17개)

- `Button` (variant, loading): 모양 변경, 진행 중이면 스피너 + 비활성화
- `Input` / `TextArea` / `Select` (label, error, options): 라벨 + 입력 + 에러 문구 묶음 (`Select`는 글자 배열과 `{ value, label }` 배열 둘 다 받음)
- `ChipGroup` (options, value, onChange, allLabel): 동그란 선택 버튼 묶음 (종류 필터)
- `Loading` (message) / `ErrorState` (message, onRetry) / `EmptyState` (message, children): 공통 상태 화면
- `StarRating` (value, onChange, size, error): `onChange`가 있으면 눌러서 고르는 별점, 없으면 보기 전용 별점. 한 컴포넌트를 폼·카드·상세에서 같이 씀
- `TypeBadge` (type): 영화/책 배지, 종류마다 색이 다름
- `RecordCard` (record) / `RecordList` (records): 기록 카드와 목록
- `RecordForm` (initialValues, submitLabel, onSubmit, onCancel): 새 기록·수정 공용 폼
- `AuthForm` (submitLabel, loadingLabel, isSignup, onSubmit): 로그인·회원가입 공용 폼, `isSignup`이면 비밀번호 확인 칸이 생김
- `Layout`, `Toast`, `ProtectedRoute`: 공통 레이아웃, 알림, 로그인 확인

로딩·에러·빈 상태는 페이지마다 따로 만들지 않고 `Loading`, `ErrorState`, `EmptyState`를 홈·목록·상세·수정 페이지가 함께 씁니다.

---

## 7. 상태 관리

- **폼 입력 (controlled input):** `RecordForm`의 `values` state가 입력칸의 값. `onChange`에서 바꿉니다.
- **상태 끌어올리기:** 별점 값은 `RecordForm`이 가지고, `StarRating`에는 `value`와 `onChange`만 내려 줍니다. 별을 누르면 `onChange(4)`로 부모에게 알려 → 부모 state가 바뀌고 → 별이 다시 그려집니다. 마우스를 올렸을 때의 미리보기(`hover`)는 `StarRating`만 알면 되는 값이라 `StarRating` 안에 둡니다.
- **목록·상세 데이터 + 로딩/에러:** 커스텀 훅 `useRecords()`, `useRecord(id)`가 데이터, `status`(loading/success/error/notfound), `error`를 관리합니다.
- **필터 상태:** 목록 페이지가 종류·별점·정렬·검색어 state 4개를 가지고, `useMemo`로 거르고 정렬한 결과만 그립니다.
- **전역 상태 (보너스):** `AuthContext`로 로그인한 사용자(`user`)를, `ToastContext`로 알림을 관리합니다. 어느 페이지에서든 `showToast("저장했어요")`를 부르면 화면 아래에 알림이 뜹니다.

### useEffect와 데이터 요청

- `useRecords()`: 화면이 처음 나타날 때 `useEffect(() => { reload(); }, [reload])`가 한 번 실행되어 목록을 요청합니다. `reload`는 `useCallback(..., [])`이라 바뀌지 않으므로 다시 실행되지 않습니다.
- `useRecord(id)`: `reload`가 `useCallback(..., [id])`이라 **주소의 id가 바뀌면** reload가 새로 만들어지고, effect가 다시 실행되어 새 기록을 불러옵니다.

---

## 8. 이벤트 → 상태 → 렌더링 흐름 (6곳)

1. **별 클릭 → 별점:** 클릭 → `rating` 변경 → 그 개수만큼 별이 채워지고 "4점"이 표시됨 (마우스를 올리면 `hover` state로 미리보기)
2. **감상 입력 → 글자 수:** 입력 → `review` 변경 → "(11/100)" 글자 수가 바로 바뀜
3. **필터·정렬·검색 → 목록:** state 변경 → `useMemo`로 거른 목록과 개수가 다시 그려짐
4. **데이터 도착 → 홈 요약:** `records` 변경 → 전체·영화·책 개수와 평균 별점이 계산되어 그려짐
5. **저장 성공 → 알림 + 이동:** 제출 → Firestore 저장 성공 → `showToast()` (전역 상태) → 알림 + 상세로 이동
6. **삭제 버튼 → 확인 상자:** 삭제 클릭 → `confirming = true` → "정말 삭제할까요?" 상자로 바뀜

---

## 9. 비동기 상태 UI (모든 핵심 화면 공통)

- **로딩:** `Loading` 스피너 + "불러오는 중..."
- **성공:** 기록 카드 목록 / 상세
- **빈 상태:** `EmptyState` "표시할 데이터가 없습니다." (+ 첫 기록 남기기 버튼), 필터 결과가 없을 때도 안내
- **에러:** `ErrorState` "요청에 실패했습니다. 다시 시도하세요." + 이유 + 다시 시도 버튼
- **없는 데이터:** `/records/없는id` → "해당 기록을 찾을 수 없습니다."
- **저장·삭제 실패:** 폼 위(또는 버튼 위)에 "저장에 실패했습니다: 이유" (권한/네트워크 등)
- **제출 중:** 버튼이 "저장 중..." + 스피너, 비활성화되어 두 번 누를 수 없음
- **환경변수 누락:** Firebase 값이 없으면 "Firebase 환경변수가 설정되지 않았습니다."를 보여 줌

---

## 10. 폼 검증

- 제목: 필수, 50자 이하
- 종류: 영화 또는 책 중 선택
- 별점: 1~5 중 선택
- 한 줄 감상: 필수, 2자 이상 100자 이하 (글자 수 표시)
- 본 날짜: 선택, 미래 날짜 불가
- 공백만 입력해도 빈 값으로 봅니다 (`trim()`). 한 번 제출한 뒤에는 입력할 때마다 다시 검사합니다.
- Firestore 보안 규칙(`firestore.rules`)에서도 제목 길이, 종류, 별점 범위, 감상 길이를 한 번 더 확인합니다.

---

## 11. 보너스

- **전역 상태:** `AuthContext` (로그인 사용자), `ToastContext` (알림)
- **인증:** Firebase Auth 이메일·비밀번호 로그인
  - 로그인 흐름: 로그인 폼 제출 → `logIn()` → Firebase가 상태 변화를 알림 → `AuthContext`의 `user` 변경 → 메뉴와 페이지가 다시 그려짐
  - 보호 라우트: `ProtectedRoute`가 `user`를 보고, 없으면 `/login`으로 보냄. 원래 가려던 주소를 기억했다가 로그인 후 돌아옴
  - 화면에서 막는 것만으로는 부족해서 `firestore.rules`에서도 로그인한 사람만 쓰게 막음
- **메모이제이션:** `useMemo` (필터·정렬 결과, 홈 요약, Context 값), `useCallback` (reload, showToast)
