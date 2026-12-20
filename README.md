# 📒 스터디 로그 (코디세이 미션 1-2)

공부한 내용을 **등록·조회·수정·삭제(CRUD)** 하는 React SPA입니다.
과목, 공부 시간, 날짜, 배운 내용을 기록하고 검색·과목 필터로 다시 찾아볼 수 있습니다.

이 미션의 목표는 화면을 예쁘게 만드는 것보다 **"사용자 이벤트 → 상태 변화 → 렌더링 변화"** 흐름과 **컴포넌트 구조·데이터 흐름**을 React로 직접 구현하는 것입니다.

- 배포 URL: (배포 후 입력)
- 저장소: https://github.com/m00n240/all.2.1.2

---

## 1. 기술 스택

- **React 18** (Vite로 프로젝트 생성·빌드)
- **React Router v6**: 라우팅
- **Supabase**: 원격 데이터베이스 (PostgreSQL), `@supabase/supabase-js`
- **JavaScript**, **순수 CSS** (CSS 변수)
- **Vercel**: 배포

---

## 2. 로컬 실행 방법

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

`.env` 파일 내용:

```
VITE_SUPABASE_URL=Supabase 프로젝트 URL
VITE_SUPABASE_ANON_KEY=Supabase anon(public) key
```

- `.env`는 `.gitignore`에 들어 있어서 GitHub에 올라가지 않습니다.
- 배포할 때는 Vercel 대시보드의 **Environment Variables**에 같은 두 값을 등록합니다.

### Supabase 테이블 만들기

Supabase 대시보드 → **SQL Editor**에 `supabase/schema.sql` 내용을 붙여 넣고 실행하면 `studies` 테이블과 예시 데이터 3개가 만들어집니다.

- `id`, `title`(제목), `subject`(과목), `content`(내용), `minutes`(공부 시간), `studied_on`(날짜), `created_at`

---

## 3. 라우트 (6개)

- `/` 홈: 소개, 기록 수·총 공부 시간, 최근 기록 3개
- `/studies` 목록: 검색 + 과목 필터 + 카드 목록
- `/studies/new` 등록: 폼 + 실시간 미리보기
- `/studies/:id` 상세: 주소의 id로 기록 하나 조회, 수정·삭제 버튼
- `/studies/:id/edit` 수정: 기존 값이 채워진 폼
- `*` Not Found: 잘못된 주소

모든 페이지는 공통 레이아웃(`Layout`: 헤더·메뉴·푸터) 안에 들어가고, 메뉴(홈 / 기록 목록 / 새 기록)로 이동할 수 있습니다. `vercel.json`의 rewrites 설정으로 배포 환경에서 `/studies/3` 같은 주소로 바로 들어가도 페이지가 열립니다.

---

## 4. 폴더 구조

```
src/
├── main.jsx              ← 시작점 (BrowserRouter, ToastProvider로 감쌈)
├── App.jsx               ← 라우트 정의
├── pages/                ← 라우트 단위 화면 (주소 1개 = 페이지 1개)
│   ├── HomePage.jsx
│   ├── StudyListPage.jsx
│   ├── StudyDetailPage.jsx
│   ├── StudyNewPage.jsx
│   ├── StudyEditPage.jsx
│   └── NotFoundPage.jsx
├── components/           ← 재사용 UI 컴포넌트
│   ├── Layout.jsx  Toast.jsx
│   ├── Button.jsx  Input.jsx  TextArea.jsx  Select.jsx
│   ├── Loading.jsx  ErrorState.jsx  EmptyState.jsx
│   ├── StudyCard.jsx  StudyList.jsx  FilterBar.jsx  StudyForm.jsx
├── hooks/                ← 커스텀 훅 (데이터 조회 + 로딩/에러 상태)
│   ├── useStudies.js     ← 목록
│   └── useStudy.js       ← 상세 (id)
├── lib/                  ← Supabase 연결, CRUD 함수, 검사 함수, 상수
│   ├── supabase.js  studyApi.js  validate.js  constants.js
├── context/
│   └── ToastContext.jsx  ← 전역 알림 상태 (보너스)
└── styles/global.css
```

**나눈 기준**
- **pages:** 주소마다 하나. 데이터를 불러오고 상태를 가진 "똑똑한" 컴포넌트입니다.
- **components:** 받은 props대로 그리기만 하는 UI 조각입니다. 여러 페이지에서 다시 씁니다.
- **hooks:** "데이터 요청 + 로딩/에러 상태" 로직을 페이지 밖으로 꺼냈습니다.
- **lib:** Supabase와 통신하는 코드는 `studyApi.js` 한 곳에만 있습니다. 페이지는 Supabase 사용법을 몰라도 됩니다.

---

## 5. 재사용 컴포넌트 (11개, 모두 props로 표시나 동작이 달라짐)

- `Button` (variant, loading): 모양 변경, 진행 중이면 스피너와 비활성화
- `Input` / `TextArea` / `Select` (label, error, options): 라벨 + 입력 + 에러 문구 묶음
- `Loading` (message): 공통 로딩 화면
- `ErrorState` (message, onRetry): 공통 에러 화면 + 다시 시도 버튼
- `EmptyState` (message, children): 공통 빈 상태 화면
- `StudyCard` (study): 기록 카드 하나
- `StudyList` (studies): 카드 목록 (Grid, `map`)
- `FilterBar` (keyword, subject, onKeywordChange, onSubjectChange, count): 검색 + 과목 필터
- `StudyForm` (initialValues, submitLabel, onSubmit, onCancel): 등록·수정 공용 폼

로딩·에러·빈 상태는 페이지마다 따로 만들지 않고 `Loading`, `ErrorState`, `EmptyState` 세 컴포넌트를 홈·목록·상세·수정 페이지가 함께 씁니다.

---

## 6. 상태 관리

- **폼 입력 (controlled input):** `StudyForm`의 `values` state가 곧 입력칸의 값. `onChange`에서 `setValues`로 바꿉니다.
- **목록·상세 데이터 + 로딩/에러:** 커스텀 훅 `useStudies()`, `useStudy(id)`가 `data`, `status`(loading/success/error/notfound), `error`를 관리합니다.
- **필터 상태:** `StudyListPage`가 `keyword`, `subject`를 가지고 `FilterBar`에 props로 내려 줍니다. FilterBar는 바뀐 값을 함수(props)로 부모에게 올려 보냅니다. (상태는 위에, 데이터는 아래로)
- **전역 상태 (보너스):** `ToastContext`로 알림을 관리합니다. 어느 페이지에서든 `showToast("저장했어요")`를 부르면 화면 아래에 알림이 뜹니다.

### useEffect와 데이터 요청

- `useStudies()`: 화면이 처음 나타날 때 `useEffect(() => { reload(); }, [reload])`가 한 번 실행되어 목록을 요청합니다. `reload`는 `useCallback(..., [])`이라 바뀌지 않으므로 다시 실행되지 않습니다.
- `useStudy(id)`: `reload`가 `useCallback(..., [id])`이라 **주소의 id가 바뀌면** reload가 새로 만들어지고, effect가 다시 실행되어 새 기록을 불러옵니다.

---

## 7. 이벤트 → 상태 → 렌더링 흐름 (5곳)

1. **필터·검색 → 목록:** 과목 선택 / 검색어 입력 → `subject`, `keyword` 변경 → `useMemo`로 거른 `filtered` → 카드 목록과 개수가 바뀜
2. **입력 → 미리보기:** 폼 입력 → `values` 변경 → 오른쪽 미리보기 카드가 바로 바뀜
3. **저장 성공 → 알림 + 이동:** 제출 → Supabase 저장 성공 → `showToast()` (전역 상태) → 알림 표시 + 상세 페이지로 이동
4. **삭제 버튼 → 확인 상자:** 삭제 클릭 → `confirming = true` → "정말 삭제할까요?" 상자로 바뀜
5. **제출 → 검사 결과:** 제출 → `errors` 변경 → 칸 아래 에러 문구와 빨간 테두리. 제출 후에는 입력할 때마다 다시 검사

---

## 8. 비동기 상태 UI (모든 핵심 화면 공통)

- **로딩:** `Loading` 스피너 + "불러오는 중..."
- **성공:** 카드 목록 / 상세 내용
- **빈 상태:** `EmptyState` "표시할 데이터가 없습니다." (+ 첫 기록 쓰기 버튼), 검색 결과가 없으면 "조건에 맞는 기록이 없습니다."
- **에러:** `ErrorState` "요청에 실패했습니다. 다시 시도하세요." + 이유 + 다시 시도 버튼
- **없는 기록:** `/studies/999` → "해당 기록을 찾을 수 없습니다."
- **저장·삭제 실패:** 폼 위(또는 버튼 위)에 "저장에 실패했습니다: 이유" 표시
- **제출 중:** 버튼이 "저장 중..." + 스피너로 바뀌고 비활성화되어 두 번 누를 수 없음
- **환경변수 누락:** Supabase 값이 없으면 에러 화면에 "Supabase 환경변수가 설정되지 않았습니다."를 보여 줌

---

## 9. 폼 검증

- 제목: 필수, 50자 이하
- 과목: 필수 (선택 상자)
- 공부 시간: 1분 이상
- 날짜: 필수
- 내용: 필수
- 공백만 입력해도 빈 값으로 봅니다 (`trim()`).

---

## 10. 보너스

- **전역 상태:** `ToastContext` (알림)
- **메모이제이션:** `useMemo` (필터 결과, 총 공부 시간, Context 값), `useCallback` (reload, showToast)
