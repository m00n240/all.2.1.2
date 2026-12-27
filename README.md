# 오늘 한편 (코디세이 미션 1-2)

> 오늘의 기분에 딱 맞는 한 편.

지금 기분을 고르면 **어울리는 영화·드라마·애니를 하나 추천해 주는** React SPA입니다.
작품 정보는 Firebase(Firestore)에 저장되어 **등록·조회·수정·삭제(CRUD)** 할 수 있습니다. 추천은 로그인 없이 누구나 받을 수 있고, 작품을 등록·수정·삭제하는 관리 기능은 로그인해야 보입니다.

- 배포 URL: https://all-2-1-2.vercel.app
- 저장소: https://github.com/m00n240/all.2.1.2

---

## 배포 URL 실행 증거 (CRUD 동작 확인)

- **실행한 곳:** 배포 사이트 https://all-2-1-2.vercel.app (로컬 아님)
- **실행한 때:** 2026-12-27 12:42 (한국 시간)
- **방법:** 로그인한 뒤 임시 작품 하나를 등록 → 조회 → 수정 → 삭제하고, 단계마다 화면에 나온 글자와 Firestore 서버의 응답을 기록함
- **임시 작품의 문서 id:** `HtcMLhLjfNyHH7FTt1kb`

| 동작 | 주소 | 화면에 나온 결과 | 서버 응답 | 배포 화면 캡처 |
|---|---|---|---|---|
| **등록 (Create)** 12:42:24 | `/picks/new` → `/picks/HtcMLhLjfNyHH7FTt1kb` | "작품을 등록했어요." 알림 | `200`, 제목 "CRUD 확인용 작품" | <img src="docs/crud-1-create.jpg" alt="등록 폼을 채운 화면" width="260"> |
| **조회 (Read)** 12:42:34 | `/picks`, `/picks/HtcMLhLjfNyHH7FTt1kb` | 목록 23개 → 24개, 상세에 저장한 내용이 나옴 | 등록과 같음 | <img src="docs/crud-2-read.jpg" alt="등록된 작품의 상세 화면" width="260"> |
| **수정 (Update)** 12:42:53 | `/picks/HtcMLhLjfNyHH7FTt1kb/edit` | "수정했어요." 알림, 제목과 소개가 바뀜 | `200`, 제목 "CRUD 확인용 작품 (수정됨)" | <img src="docs/crud-3-update.jpg" alt="제목과 소개를 수정한 화면" width="260"> |
| **삭제 (Delete)** 12:42:55 | `/picks` | "삭제했어요." 알림, 24개 → 23개, 검색해도 없음 | `404 NOT_FOUND` | <img src="docs/crud-4-delete.jpg" alt="삭제한 뒤 검색해도 없는 화면" width="260"> |

- 빈 폼으로 등록하면 오류 문구 3개가 나오고 저장되지 않음 (12:42:23)
- 삭제한 주소를 다시 열면 "해당 작품을 찾을 수 없습니다."가 나옴 (12:42:56)
- 서버 응답 원문: [docs/crud-log.md](docs/crud-log.md)

---

## 1. 주요 기능

1. **골라 줘:** 기분과 종류를 고르고 버튼을 누르면 작품 한 편을 추천해 줌 (방금 나온 작품은 연속으로 안 나옴)
2. **전체 작품:** 기분·종류·제목 검색을 함께 쓰는 필터, 정렬(최신순·오래된순·가나다순)
3. **작품 상세:** 추천하는 이유와 작품 소개를 보여 줌
4. **찜하기:** 하트를 누르면 "찜한 작품"에 모임. 로그인 없이 쓸 수 있고 이 브라우저에만 저장됨
5. **작품 등록·수정·삭제 (로그인 필요):** 사진은 파일로 고르거나 붙여넣기(Cmd+V). 사진을 넣으면 출처를 꼭 적어야 함
6. **회원가입·로그인·로그아웃**

---

## 2. 기술 스택

- **React 18** (Vite), **React Router v6**
- **Firebase Cloud Firestore** (데이터), **Firebase Authentication** (이메일 로그인)
- **Lucide** (아이콘)
- **Vercel** (배포)
- **JavaScript**, **순수 CSS** (CSS 변수)

### Firebase를 고른 이유

**한 문장 요약**
- **선택 이유:** 서버를 직접 만들지 않아도 되고, 저장할 데이터가 작품 한 종류뿐이라 문서 하나 = 작품 하나로 간단하게 저장할 수 있어서 골랐습니다.
- **연동 어려움:** 저장 항목을 바꿨는데 보안 규칙은 그대로여서 저장이 안 됐고, 코드와 규칙을 같이 고쳐서 해결했습니다.

**자세한 이유**
- **서버를 직접 만들지 않아도 됨:** React 코드에서 바로 데이터를 저장하고 불러올 수 있어서, 이번 과제의 목표인 React에 집중할 수 있음
- **데이터와 로그인을 한곳에서 해결:** Firestore(데이터)와 Authentication(로그인)이 같이 있어서, "로그인한 사람만 등록, 등록한 사람만 수정·삭제"를 만들기 쉬움
- **데이터 모양이 단순함:** 저장하는 것이 작품 한 종류뿐이라, 표를 미리 설계해야 하는 Supabase(SQL)보다 문서 하나 = 작품 하나인 Firestore가 간단함

**Supabase와 비교**

| | Firebase (선택) | Supabase |
|---|---|---|
| 데이터 저장 방식 | 문서(JSON 모양). 자바스크립트 객체를 그대로 저장 | 표(PostgreSQL). 열과 자료형을 먼저 설계 |
| 항목을 추가할 때 | 바로 저장하면 됨 (보안 규칙에서 검사하는 항목이면 규칙도 수정) | 표에 열을 추가해야 함 |
| 로그인 | 제공 | 제공 |
| 권한 설정 | 보안 규칙 파일 (`firestore.rules`) | SQL로 쓰는 행 단위 정책(RLS) |
| 잘 맞는 경우 | 데이터 종류가 적고 모양이 자주 바뀔 때 | 여러 표를 연결해서 검색할 때 |

이 프로젝트는 데이터가 작품 한 종류뿐이고, 만드는 동안 연도·장르 같은 항목이 계속 추가되어서 Firebase가 더 맞았음. 작품에 댓글이나 배우 정보처럼 서로 연결된 데이터가 많아지면 Supabase가 더 나을 수 있음

### 연동하면서 어려웠던 점과 해결

| 어려웠던 점 | 원인 | 해결 |
|---|---|---|
| 코드를 바꿨는데 저장이 안 됨 | 별점을 뺐는데 게시된 보안 규칙은 별점을 필수로 검사함 | `firestore.rules`를 고쳐 콘솔에서 다시 게시 |
| 배포 사이트는 Firebase 설정값을 모름 | `.env`는 GitHub에 올리지 않음 | Vercel의 Environment Variables에 같은 값 6개 등록 |
| 큰 사진을 저장할 수 없음 | Firestore 문서 하나는 최대 1MB | 저장 전에 가로 400px로 줄임 (`lib/image.js`) |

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

**환경변수 6개** (배포할 때는 Vercel의 Environment Variables에 똑같이 등록)

- `VITE_FIREBASE_...` 6개: Firebase 콘솔 → 프로젝트 설정 → 내 앱 → `firebaseConfig`

**Firebase 콘솔 설정**
- Authentication → 로그인 방법에서 **이메일/비밀번호** 켜기
- Firestore → 규칙 탭에 `firestore.rules` 내용을 붙여 넣고 게시

---

## 4. 라우트 (9개)

**라우트와 페이지 대응표**

| 주소 | 페이지 파일 (`src/pages/`) | 역할 | CRUD | 로그인 |
|---|---|---|---|---|
| `/` | `HomePage.jsx` | 기분에 맞는 작품 한 편 추천 | 조회 | |
| `/picks` | `PickListPage.jsx` | 전체 작품, 필터·정렬·검색 | 조회 (목록) | |
| `/picks/:id` | `PickDetailPage.jsx` | 작품 상세 | 조회 (상세), **삭제** | 삭제할 때 필요 |
| `/picks/new` | `PickNewPage.jsx` | 작품 등록 | **등록** | 필요 |
| `/picks/:id/edit` | `PickEditPage.jsx` | 작품 수정 | **수정** | 필요 |
| `/favorites` | `FavoritesPage.jsx` | 찜한 작품 | 조회 | |
| `/login` | `LoginPage.jsx` | 로그인 | | |
| `/signup` | `SignupPage.jsx` | 회원가입 | | |
| `*` | `NotFoundPage.jsx` | 없는 주소 안내 (404) | | |

**중첩 구조:** 모든 페이지는 `Layout`(헤더·메뉴) 안에 들어가고, 로그인이 필요한 두 페이지는 `ProtectedRoute` 안에 한 번 더 들어감

```
Layout ─┬─ 일반 페이지 (/, /picks, /picks/:id, /favorites, /login, /signup, *)
        └─ ProtectedRoute ── 로그인이 필요한 페이지 (/picks/new, /picks/:id/edit)
```

주소가 바뀌면 `App.jsx`의 `<Routes>`가 주소에 맞는 페이지를 골라 `Layout`(헤더·메뉴) 안에 그립니다.

**라우팅 → 상태 → 렌더링 예시**

| | 1. 주소가 바뀜 | 2. 페이지가 나타남 | 3. 상태가 바뀜 | 4. 화면이 다시 그려짐 |
|---|---|---|---|---|
| 카드 클릭 | `/picks/abc` | `PickDetailPage` | `status`: `"loading"` → `"success"`, `pick`에 작품이 들어감 | `Loading` → `PickSummary` |
| "전체 작품" 메뉴 클릭 후 "김" 검색 | `/picks` | `PickListPage` | `keyword`: `""` → `"김"` | 제목에 "김"이 있는 카드만 남음 |
| 로그인 안 하고 `/picks/new` 입력 | `/login`으로 바뀜 | `LoginPage` | 로그인하면 `user`: `null` → 사용자 | 원래 가려던 `PickNewPage`가 나타남 |

### CRUD 함수 (`src/lib/pickApi.js`)

| 함수 | CRUD | 입력 → 반환값 | 사용처 |
|---|---|---|---|
| `fetchPicks()` | 조회 (목록) | 없음 → `[{ id, title, ... }]` | `usePicks` |
| `fetchPick(id)` | 조회 (상세) | `"abc"` → `{ id: "abc", title, ... }`, 없으면 `null` | `usePick` |
| `createPick(uid, pick)` | 등록 | `uid`, `{ title, ... }` → 새 id `"abc"` | `PickNewPage` |
| `updatePick(id, pick)` | 수정 | `"abc"`, `{ title, ... }` → 없음 | `PickEditPage` |
| `deletePick(id)` | 삭제 | `"abc"` → 없음 | `PickDetailPage` |

실패하면 모두 읽기 쉬운 문장의 에러를 던짐 (예: "네트워크 연결을 확인하세요.")

### 폼: 검증 실패와 저장 실패의 차이 (`src/components/PickForm.jsx`)

| | 검증 실패 | 저장(제출) 실패 |
|---|---|---|
| 언제 | 잘못 입력하고 제출했을 때 | 검증은 통과했지만 Firebase 저장이 실패했을 때 |
| Firebase 요청 | 안 함 | 함 |
| state | `errors` (칸마다 하나씩) | `submitError` (하나) |
| 화면 | 잘못된 칸 **바로 아래**에 빨간 문구 | 칸은 그대로, **버튼 위**에 "저장에 실패했습니다: 이유" |
| 다시 하려면 | 칸을 고치면 바로 문구가 사라짐 | 입력한 내용이 남아 있어서 버튼을 다시 누르면 됨 |

**칸별 에러 규칙** (`src/lib/validate.js`)

| 칸 | 필수 | 에러가 나오는 조건 | 문구 |
|---|---|---|---|
| 제목 | 필수 | 비어 있음 / 100자 초과 | "제목을 입력하세요." / "제목은 100자 이하로 입력하세요." |
| 어울리는 기분 | 필수 | 하나도 안 고름 | "어울리는 기분을 하나 이상 골라 주세요." |
| 작품 소개 | 필수 | 10자 미만 / 300자 초과 | "작품 소개를 10자 이상 입력하세요." / "작품 소개는 300자 이하로 입력하세요." |
| 사진 출처 | 사진이 있을 때만 필수 | 사진이 있는데 비어 있음 / 100자 초과 | "사진을 어디서 가져왔는지 적어 주세요." / "출처는 100자 이하로 입력하세요." |
| 나온 해 | 선택 | 적었는데 4자리 연도가 아님 | "연도는 2019처럼 숫자 4자리로 입력하세요." |
| 장르 | 선택 | 30자 초과 | "장르는 30자 이하로 입력하세요." |
| 추천하는 이유 | 선택 | 100자 초과 | "추천하는 이유는 100자 이하로 입력하세요." |

- **언제 나오나:** 처음에는 안 나오고, 제출을 한 번 누른 뒤부터 나옴. 그 뒤로는 글자를 칠 때마다 다시 검사함
- **제출 중:** `submitting`이 `true`인 동안 버튼이 "저장 중..."으로 바뀌고 누를 수 없음

---

## 5. 폴더 구조

```
src/
├── main.jsx     ← 시작점 (Provider로 감쌈)
├── App.jsx      ← 라우트 정의
├── pages/       ← 라우트 단위 화면 (주소 1개 = 페이지 1개)
├── components/  ← 재사용 UI 컴포넌트
├── hooks/       ← usePicks(목록), usePick(상세)
├── lib/         ← pickApi(CRUD), authApi(로그인), validate(검사),
│                  image(사진 줄이기), constants, firebase
├── context/     ← 전역 상태: AuthContext(로그인 사용자), ToastContext(알림),
│                  FavoriteContext(찜)
└── styles/global.css
```

**폴더별 책임과 대표 파일**

| 폴더 | 책임 | 대표 파일 | 나눈 이유 |
|---|---|---|---|
| `pages` | 주소 하나에 해당하는 화면 | `HomePage.jsx`, `PickListPage.jsx` | 주소만 알면 파일을 바로 찾음 |
| `components` | props를 받아 그리는 조각 | `PickCard.jsx`, `Button.jsx` | 여러 페이지에서 다시 씀 |
| `hooks` | 데이터 요청 + 로딩/에러 상태 | `usePicks.js`, `usePick.js` | 같은 요청 코드를 반복하지 않음 |
| `lib` | 화면과 상관없는 함수 | `pickApi.js`, `validate.js` | Firebase 코드를 한곳에 모음 |
| `context` | 여러 화면이 같이 쓰는 전역 상태 | `AuthContext.jsx`, `FavoriteContext.jsx` | props로 여러 단계를 내려보내지 않음 |

- **장점:** 고칠 곳을 찾기 쉽고, 한 파일이 한 가지 일만 함
- **단점:** 파일 수가 많아져서, 기능 하나를 볼 때 여러 폴더를 오가야 함. 그래도 페이지가 9개라 한 파일에 몰아 쓰는 것보다 찾기 쉬워서 이 구조를 선택함

**훅별 역할**

페이지는 "무엇을 보여 줄지", 훅은 "데이터를 어떻게 가져올지"를 맡음

| 훅 | 역할 | 훅으로 나눈 이유 | 쓰는 예시 |
|---|---|---|---|
| `usePicks()` | 작품 **목록**을 불러옴 | 목록이 필요한 페이지가 3개라서 | `const { picks, status, error, reload } = usePicks();` |
| `usePick(id)` | 작품 **하나**를 불러오고, 없는 작품인지도 알려 줌 | 상세와 수정 페이지가 같은 작품을 불러와서 | `const { pick, status, error, reload } = usePick(id);` |

**훅이 없다면:** 홈, 전체 작품, 찜한 작품에 아래 코드를 **3번** 써야 함

```jsx
const [picks, setPicks] = useState([]);
const [status, setStatus] = useState("loading");
const [error, setError] = useState(null);
const reload = useCallback(async () => {
  setStatus("loading");
  setError(null);
  try {
    setPicks(await fetchPicks());
    setStatus("success");
  } catch (err) {
    setError(err.message);
    setStatus("error");
  }
}, []);
useEffect(() => { reload(); }, [reload]);
```

**훅을 쓴 지금:** 페이지마다 **한 줄**. 요청 방법을 바꿀 때도 `hooks/usePicks.js` 하나만 고치면 됨

```jsx
const { picks, status, error, reload } = usePicks();
```

---

## 6. 주요 재사용 컴포넌트

**쪼갠 기준:** 두 곳 이상에서 쓰면 나눔 → 한 곳에서만 써도 맡은 일이 따로 있으면 나눔 → 둘 다 아니면 페이지 안에 둠

| | 공용 UI | 작품용(도메인) UI |
|---|---|---|
| 나눈 기준 | 작품을 몰라도 그릴 수 있음 | 작품 데이터를 알아야 그릴 수 있음 |
| 예시 | `Button`, `Input`, `Select`, `SearchInput`, `ErrorState` | `PickCard`, `PickForm`, `Poster`, `MoodTags` |

**목록**
- `Button`, `Input`, `TextArea`, `Select`, `SearchInput`, `ChipGroup`(하나 고르기), `TypeTabs`(종류 탭), `StickerPicker`(여러 개 고르기)
- `Loading`, `PickSkeleton`(목록 로딩), `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 여러 페이지가 같이 씀
- `Poster`(사진이 없으면 기분 이모지 그림), `MoodTags`, `FavoriteButton`
- `PickCard`, `PickList`, `PickSummary`(추천 결과·상세 공용), `PickForm`(추가·수정 공용), `PhotoField`
- `AuthForm`(로그인·회원가입 공용), `ProfileMenu`

**상태 화면의 흐름** (모든 페이지가 같은 순서)

**한 줄 요약:** `loading` → `success`(작품 화면 또는 빈 화면) / `error`(다시 시도 → `loading`)

```
                 ┌─ 데이터 있음 ──▶ 작품 화면
요청 ──▶ 로딩 ───┼─ 데이터 없음 ──▶ EmptyState
          ▲      └─ 실패 ───────▶ ErrorState ──┐
          └──────── "다시 시도" 클릭 ───────────┘
```

**페이지별로 쓰는 상태 컴포넌트와 조건**

| 페이지 | 로딩 `status === "loading"` | 실패 `status === "error"` | 비어 있음 / 없음 | 성공 |
|---|---|---|---|---|
| 홈 | `PickSkeleton` | `ErrorState` | `EmptyState` (`picks.length === 0`) | `PickList` |
| 전체 작품 | `PickSkeleton` | `ErrorState` | `EmptyState` (`picks` 또는 필터 결과 `visible`이 0개) | `PickList` |
| 찜한 작품 | `PickSkeleton` | `ErrorState` | `EmptyState` (`saved.length === 0`) | `PickList` |
| 상세 | `Loading` | `ErrorState` | `EmptyState` (`status === "notfound"`) | `PickSummary` |
| 수정 | `Loading` | `ErrorState` | `EmptyState` (`"notfound"` 또는 내 작품이 아님) | `PickForm` |

---

## 7. 상태 관리

**props와 state의 차이**
- **props:** 부모가 넣어 주는 값. 받은 쪽에서 바꿀 수 없음 (예: `PickCard`가 받는 `pick`)
- **state:** 컴포넌트가 직접 기억하는 값. 바뀌면 화면이 다시 그려짐 (예: `PickListPage`의 `keyword`)

| 구분 | 컴포넌트 | 값 | 설명 |
|---|---|---|---|
| state | `PickListPage` | `keyword` | 검색어를 기억함 |
| props | `SearchInput` | `value`, `onChange` | 검색어를 받아서 보여 주고, 바뀐 글자를 알려 줌 |
| state | `PickForm` | `values` | 폼에 입력한 값을 모두 기억함 |
| props | `StickerPicker` | `selected`, `onChange` | 고른 기분을 받아서 보여 줌 |
| state | `HomePage` | `chosen` | 추천된 작품을 기억함 |
| props | `PickSummary` | `pick` | 추천된 작품을 받아서 그림 |

검색어를 `PickListPage`에 둔 이유: 검색창과 작품 목록이 둘 다 써야 해서, 둘을 감싸는 부모에 둠

**값이 움직이는 방향**

```
              PickListPage   ← state: keyword(검색어), type, mood, sort
              │         ▲
  하향(props)  │         │  상향(onChange)
  value={keyword}       │  "글자가 바뀌었어요"
              ▼         │
              SearchInput    ← state 없음. 받은 값을 보여 주고 바뀐 글자를 알려 주기만 함

              PickListPage ── picks={visible} (하향) ──▶ PickList ── pick={pick} (하향) ──▶ PickCard
```

**상태를 둔 곳**
- **폼 입력 (controlled input):** `PickForm`의 `values` state
- **목록·상세 데이터 + 로딩/에러:** 커스텀 훅 `usePicks()`, `usePick(id)`
- **전역 상태:** 로그인 사용자, 알림, 찜한 작품

### useEffect와 데이터 요청

| | `usePicks()` | `usePick(id)` |
|---|---|---|
| 가져오는 것 | 작품 목록 | 작품 하나 |
| 언제 요청하나 | 화면이 처음 나타날 때 한 번 | 처음 한 번 + 주소의 `id`가 바뀔 때마다 |
| 없는 경우 | 빈 배열 → 빈 상태 화면 | `notfound` → "찾을 수 없습니다" |

**의존성 배열별로 다시 실행되는 때**

| 파일 | 의존성 배열 | 그 안의 값이 바뀌는 때 | effect가 실행되는 때 |
|---|---|---|---|
| `usePicks.js` | `[reload]` | `reload`를 `useCallback(..., [])`로 기억해서 안 바뀜 | 처음 한 번만 |
| `usePick.js` | `[reload]` | `reload`를 `useCallback(..., [id])`로 기억해서 `id`가 바뀔 때만 바뀜 | 처음 한 번 + `id`가 바뀔 때 |
| `FavoriteContext.jsx` | `[favorites]` | 하트를 누를 때 | 처음 한 번 + 찜이 바뀔 때 (브라우저에 저장) |
| `Layout.jsx` | `[pathname]` | 주소가 바뀔 때 | 처음 한 번 + 주소가 바뀔 때 (화면을 맨 위로 올림) |

`[reload]`는 "작품을 불러오는 함수가 새로 만들어지면 다시 실행하라"는 뜻입니다.

**`id`가 바뀔 때 다시 요청되는 흐름**
1. `/picks/abc`를 열면 → `id`는 `"abc"` → `reload` 만들어짐 → effect 실행 → `fetchPick("abc")` 요청
2. "찜하기"를 누르면 → 화면은 다시 그려지지만 `id`가 그대로라 `reload`도 그대로 → effect 실행 안 됨 → 요청 안 함
3. 주소가 `/picks/xyz`로 바뀌면 → `id`가 `"xyz"` → `reload`가 새로 만들어짐 → effect 다시 실행 → `fetchPick("xyz")` 요청

---

## 8. 이벤트 → 상태 → 렌더링 흐름

| 이벤트 | 바뀌는 state | 화면이 바뀌는 컴포넌트 | 파일 |
|---|---|---|---|
| "작품 찾기" 클릭 | `chosen`, `step` | `PickSummary`가 나타남 | `HomePage.jsx` |
| 하트 클릭 | `favorites` | `FavoriteButton`이 채워지고 `Toast`가 뜸 | `FavoriteContext.jsx` |
| 기분 스티커 클릭 | `values.moods` | `StickerPicker`가 노란색으로 바뀜 | `PickForm.jsx` |
| 검색어 입력 | `keyword` | `PickList`에 맞는 카드만 남음 | `PickListPage.jsx` |

**기능 하나로 전체 흐름 보기: "작품 찾기"**

라우팅(`/`) → 컴포넌트(`HomePage`) → 상태(`chosen`이 `null`로 준비됨) → 이벤트(버튼 클릭 → `handleDraw`) → 상태 변경(`setChosen`, `setStep("result")`) → 렌더링(`PickSummary`가 나타남)

---

## 9. 보너스

- **전역 상태:** `AuthContext`(로그인 사용자), `ToastContext`(알림), `FavoriteContext`(찜)
- **메모이제이션:** `useMemo`(필터·정렬), `useCallback`(reload), `React.memo`(`PickCard`)
- **인증:** Firebase Auth 로그인, `ProtectedRoute`로 보호 라우트. `firestore.rules`에서도 자기가 등록한 작품만 고치고 지우게 막음

---

## 10. 사진 출처

- 사진 출처는 작품마다 상세 페이지에 적어 둡니다. 비상업용 학습 프로젝트입니다.
