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

| 순서 | 시각 | 한 일 | 주소 | 화면에 나온 결과 | Firestore 서버 응답 | 결과 |
|---|---|---|---|---|---|---|
| 1 | 12:42:23 | 빈 폼으로 "등록하기" 클릭 | `/picks/new` | "제목을 입력하세요." 등 오류 3개, 저장 안 됨 | | 성공 |
| 2 | 12:42:24 | **등록 (Create)** | `/picks/new` → `/picks/HtcMLhLjfNyHH7FTt1kb` | 알림 "작품을 등록했어요." + 상세 페이지 | `200`, 제목 "CRUD 확인용 작품" | 성공 |
| 3 | 12:42:34 | **조회 (Read, 목록)** | `/picks` | 전체 작품 23개 → 24개, 목록에 "CRUD 확인용 작품" 있음 | | 성공 |
| 4 | 12:42:35 | **조회 (Read, 상세)** | `/picks/HtcMLhLjfNyHH7FTt1kb` | 주소로 새로 열어도 저장한 소개가 그대로 나옴 | | 성공 |
| 5 | 12:42:53 | **수정 (Update)** | `/picks/HtcMLhLjfNyHH7FTt1kb/edit` → 상세 | 알림 "수정했어요." + 바뀐 제목과 소개 | `200`, 제목 "CRUD 확인용 작품 (수정됨)" | 성공 |
| 6 | 12:42:55 | **삭제 (Delete)** | `/picks` | 알림 "삭제했어요." + 24개 → 23개, 검색하면 "찾으시는 작품이 없어요" | `404 NOT_FOUND` | 성공 |
| 7 | 12:42:56 | 삭제한 주소 다시 열기 | `/picks/HtcMLhLjfNyHH7FTt1kb` | "해당 작품을 찾을 수 없습니다." | | 성공 |

서버 응답 원문은 [docs/crud-log.md](docs/crud-log.md)에 있습니다.

**배포 화면 캡처** (위 표와 같은 실행)

| 등록: 폼 작성 | 등록 후 상세 조회: "작품을 등록했어요." |
|---|---|
| ![배포 사이트에서 등록 폼을 채운 화면](docs/crud-1-create.jpg) | ![배포 사이트에 등록된 작품의 상세 화면](docs/crud-2-read.jpg) |
| **수정 후 상세: "수정했어요."** | **삭제 후 목록: "삭제했어요."** |
| ![배포 사이트에서 제목과 소개를 수정한 화면](docs/crud-3-update.jpg) | ![배포 사이트에서 삭제한 뒤 검색해도 없는 화면](docs/crud-4-delete.jpg) |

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

1. **코드를 바꿨는데 저장이 안 됨**
   - 원인: 작품 항목에서 별점을 빼고 소개를 넣었는데, Firebase에 게시된 보안 규칙은 여전히 별점을 필수로 검사하고 있었음
   - 해결: `firestore.rules`를 새 항목에 맞게 고치고 Firebase 콘솔에서 다시 게시함. 저장하는 항목이 바뀌면 **코드와 규칙을 같이** 바꿔야 한다는 것을 알게 됨
2. **환경변수를 두 곳에 넣어야 함**
   - 원인: `.env`는 GitHub에 올리지 않으므로, 배포 사이트는 Firebase 설정값을 알 수 없음
   - 해결: Vercel의 Environment Variables에 같은 값 6개를 등록함
3. **사진 용량 제한**
   - 원인: Firestore 문서 하나는 최대 1MB라서 큰 사진을 그대로 넣을 수 없음
   - 해결: 저장하기 전에 브라우저에서 가로 400px로 줄임 (`lib/image.js`)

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

**라우터 구조 (중첩 라우트)**

```
Layout                    헤더·메뉴·푸터. 모든 페이지에 공통. <Outlet /> 자리에 아래 페이지가 들어감
├── /                     HomePage
├── /picks                PickListPage
├── /picks/:id            PickDetailPage
├── /favorites            FavoritesPage
├── /login, /signup       LoginPage, SignupPage
├── ProtectedRoute        로그인했는지 확인. 안 했으면 /login으로 보냄
│   ├── /picks/new        PickNewPage
│   └── /picks/:id/edit   PickEditPage
└── *                     NotFoundPage
```

주소가 바뀌면 `App.jsx`의 `<Routes>`가 주소에 맞는 페이지를 골라 `Layout`(헤더·메뉴) 안에 그립니다.

**주소 → 화면 예시**
1. **상세 보기:** 카드를 클릭 → 주소가 `/picks/abc`로 바뀜 → `PickDetailPage`가 나타남 → `useParams()`로 `abc`를 꺼냄 → `usePick("abc")`가 그 작품을 불러옴
2. **로그인 안 하고 등록하려 할 때:** 주소에 `/picks/new` 입력 → `ProtectedRoute`가 로그인 안 한 것을 확인 → 주소가 `/login`으로 바뀜 → `LoginPage`가 나타남 → 로그인하면 원래 가려던 `/picks/new`로 돌아감
3. **없는 주소:** `/abc/123` 입력 → 맞는 주소가 없어서 `*`에 걸림 → `NotFoundPage`(404)가 나타남

| 주소 | 페이지 | 하는 일 | CRUD |
|---|---|---|---|
| `/` | HomePage | 기분에 맞는 작품 한 편 추천 | 조회 |
| `/picks` | PickListPage | 전체 작품, 필터·정렬·검색 | 조회 (목록) |
| `/picks/:id` | PickDetailPage | 작품 상세 | 조회 (상세), **삭제** |
| `/picks/new` | PickNewPage | 작품 등록 (로그인 필요) | **등록** |
| `/picks/:id/edit` | PickEditPage | 작품 수정 (로그인 필요) | **수정** |
| `/favorites` | FavoritesPage | 찜한 작품 | 조회 |
| `/login`, `/signup` | LoginPage, SignupPage | 로그인, 회원가입 | |
| `*` | NotFoundPage | 없는 주소 안내 (404) | |

### CRUD 함수 (`src/lib/pickApi.js`)

| 함수 | 하는 일 | 넣는 것 (입력) | 돌려주는 것 (출력) | 쓰는 곳 |
|---|---|---|---|---|
| `fetchPicks()` | 목록 조회 | 없음 | 작품 배열 `[{ id, title, type, moods, ... }]` (최신순, 최대 100개) | `usePicks` |
| `fetchPick(id)` | 상세 조회 | `"abc"` | 작품 하나 `{ id: "abc", title: "엑시트", ... }`, 없으면 `null` | `usePick` |
| `createPick(uid, pick)` | 등록 | 로그인한 사람의 `uid`, `{ title: "엑시트", type: "movie", ... }` | 새 문서의 id `"abc"` | `PickNewPage` |
| `updatePick(id, pick)` | 수정 | `"abc"`, 바뀐 값 `{ title: "엑시트 2", ... }` | 없음 | `PickEditPage` |
| `deletePick(id)` | 삭제 | `"abc"` | 없음 | `PickDetailPage` |

실패하면 다섯 함수 모두 읽기 쉬운 문장의 에러를 던짐 (예: "네트워크 연결을 확인하세요.")

조회 결과를 쓰는 예시 (`PickListPage`)

```jsx
const { picks, status, error, reload } = usePicks(); // 안에서 fetchPicks()를 부름
<PickList picks={visible} />                         // 받은 배열을 필터로 거른 뒤 카드로 그림
```

### 폼: 검증 실패와 저장 실패의 차이 (`src/components/PickForm.jsx`)

| | 검증 실패 | 저장 실패 |
|---|---|---|
| 언제 | 필수 칸을 비우고 제출했을 때 | 검증은 통과했지만 Firebase 저장이 실패했을 때 |
| Firebase에 요청하나 | 안 함 | 함 |
| 기억하는 state | `errors` | `submitError` |
| 보이는 곳 | 잘못된 칸 바로 아래 ("제목을 입력하세요.") | 버튼 위 ("저장에 실패했습니다: 이유") |
| 다시 하려면 | 칸을 고치면 바로 다시 검사해서 문구가 사라짐 | 입력한 내용이 그대로 남아 있어서 버튼을 다시 누르면 됨 |

**제출 흐름:** 버튼 클릭 → `validatePick()`으로 검사 → 통과하면 `submitting`을 `true`로 (버튼이 "저장 중..."으로 바뀌고 못 누름) → 성공하면 상세로 이동, 실패하면 `submitting`을 `false`로 되돌리고 이유를 보여 줌 → 다시 제출 가능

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

**폴더별 책임과 나눈 이유**

| 폴더 | 책임 | 나눈 이유 | 사례 |
|---|---|---|---|
| `pages` | 데이터를 불러오고 상태를 가진 화면. 주소 1개 = 페이지 1개 | 주소만 알면 어느 파일인지 바로 찾을 수 있음 | `/picks` → `PickListPage` |
| `components` | 받은 props대로 그리는 조각 | 여러 페이지에서 다시 쓸 수 있음 | `PickCard`는 홈, 전체 작품, 찜한 작품에서 씀 |
| `hooks` | 데이터 요청 + 로딩/에러 상태 | 같은 요청 코드를 페이지마다 쓰지 않음 | `usePicks`를 페이지 3개가 같이 씀 |
| `lib` | 화면과 상관없는 함수 | Firebase를 다른 것으로 바꿔도 `pickApi.js`와 `authApi.js`, `firebase.js`만 고치면 됨 | `pickApi`, `validate` |
| `context` | 여러 화면이 같이 쓰는 전역 상태 | props로 여러 단계를 내려보내지 않아도 됨 | 로그인 사용자, 알림, 찜 |

- **장점:** 고칠 곳을 찾기 쉽고, 한 파일이 한 가지 일만 함
- **단점:** 파일 수가 많아져서, 기능 하나를 볼 때 여러 폴더를 오가야 함. 그래도 페이지가 9개라 한 파일에 몰아 쓰는 것보다 찾기 쉬워서 이 구조를 선택함

**훅별 역할**
- **`usePicks()`:** 작품 **목록** 전체를 한 번 불러오는 일만 맡음
- **`usePick(id)`:** 주소의 id에 맞는 작품 **하나**를 불러오고, 없는 작품인지도 알려 주는 일을 맡음
- 페이지는 "무엇을 보여 줄지", 훅은 "데이터를 어떻게 가져올지"를 맡음

**훅으로 줄인 중복 비교** (목록이 필요한 페이지: 홈, 전체 작품, 찜한 작품)

| | 훅이 없다면 | 훅을 쓴 지금 |
|---|---|---|
| 페이지마다 쓰는 코드 | `useState` 3개 + 요청 함수(`try/catch`) + `useEffect` | `const { picks, status, error, reload } = usePicks();` 한 줄 |
| 같은 요청 코드의 수 | 3번 반복 | 1번 (`hooks/usePicks.js`) |
| 요청 방법을 바꿀 때 | 페이지 3개를 모두 수정 | 훅 1개만 수정 |

---

## 6. 주요 재사용 컴포넌트

**쪼갠 기준 (우선순위 순서)**
1. **여러 곳에서 쓰는가?** 두 곳 이상에서 쓰면 무조건 나눔 (예: `PickCard`, `PickForm`, `AuthForm`)
2. **하는 일이 하나인가?** 한 곳에서만 써도 맡은 일이 따로 있으면 나눔 (예: `SearchInput`은 검색만, `ProfileMenu`는 내 메뉴만)
3. 둘 다 아니면 나누지 않고 페이지 안에 둠

**공용 UI와 작품용(도메인) UI를 나눈 기준: "작품이 뭔지 알아야 하는가?"**

| | 공용 UI | 작품용(도메인) UI |
|---|---|---|
| 기준 | 작품을 몰라도 됨. 다른 사이트에 그대로 가져가도 쓸 수 있음 | 작품 데이터(`pick`, 기분, 종류)를 알아야 그릴 수 있음 |
| 컴포넌트 | `Button`, `Input`, `TextArea`, `Select`, `SearchInput`, `ChipGroup`, `StickerPicker`, `Loading`, `ErrorState`, `EmptyState`, `Toast` | `PickCard`, `PickList`, `PickSummary`, `PickForm`, `PickSkeleton`, `Poster`, `PhotoField`, `MoodTags`, `TypeTabs`, `FavoriteButton` |

**목록**
- `Button`, `Input`, `TextArea`, `Select`, `SearchInput`, `ChipGroup`(하나 고르기), `TypeTabs`(종류 탭), `StickerPicker`(여러 개 고르기)
- `Loading`, `PickSkeleton`(목록 로딩), `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 여러 페이지가 같이 씀
- `Poster`(사진이 없으면 기분 이모지 그림), `MoodTags`, `FavoriteButton`
- `PickCard`, `PickList`, `PickSummary`(추천 결과·상세 공용), `PickForm`(추가·수정 공용), `PhotoField`
- `AuthForm`(로그인·회원가입 공용), `ProfileMenu`

**페이지별 상태 화면** (코드의 조건과 1:1로 맞춤)

| 페이지 | 로딩 `status === "loading"` | 실패 `status === "error"` | 비어 있음 / 없음 | 성공 |
|---|---|---|---|---|
| 홈 | `<PickSkeleton count={5} />` | `<ErrorState />` | `success`이고 `picks.length === 0` → `<EmptyState />` | `success`이고 `picks.length > 0` → `<PickList />` |
| 전체 작품 | `<PickSkeleton />` | `<ErrorState />` | `picks.length === 0` 또는 필터 결과 `visible.length === 0` → `<EmptyState />` | `success`이고 `visible.length > 0` → `<PickList />` |
| 찜한 작품 | `<PickSkeleton count={5} />` | `<ErrorState />` | `success`이고 `saved.length === 0` → `<EmptyState />` | `success`이고 `saved.length > 0` → `<PickList />` |
| 상세 | `<Loading />` | `<ErrorState />` | `status === "notfound"` → `<EmptyState />` | 위 조건이 모두 아니면 → `<PickSummary />` |
| 수정 | `<Loading />` | `<ErrorState />` | `status === "notfound"` 또는 내 작품이 아님 → `<EmptyState />` | 위 조건이 모두 아니면 → `<PickForm />` |

**상태가 바뀌는 기준** (`hooks/usePicks.js`, `hooks/usePick.js`)

```
요청 시작 → "loading" ─┬─ 데이터를 받음        → "success"
                      ├─ 받았는데 그런 id 없음 → "notfound" (usePick만)
                      └─ 요청 실패(catch)     → "error" → "다시 시도" 클릭 → "loading"부터 다시
```

---

## 7. 상태 관리

**props와 state의 차이**
- **props:** 부모가 넣어 주는 값. 받은 쪽에서 바꿀 수 없음 (예: `PickCard`가 받는 `pick`)
- **state:** 컴포넌트가 직접 기억하는 값. 바뀌면 화면이 다시 그려짐 (예: `PickListPage`의 `keyword`)
- 검색어는 검색창과 목록이 둘 다 써야 해서 부모인 `PickListPage`에 둠. 검색창에는 값을 내려 주고(하향), 글자를 치면 `onChange`로 알려 받음(상향)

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

**state 끌어올리기 사례**

| state | 둔 곳 (부모) | 내려 받는 자식 | 자식이 아니라 부모에 둔 이유 |
|---|---|---|---|
| `keyword`, `type`, `mood` | `PickListPage` | `SearchInput`, `TypeTabs`, `ChipGroup` | 세 값을 모두 합쳐서 목록을 걸러야 해서 |
| `values` (제목, 기분, 사진 등) | `PickForm` | `Input`, `StickerPicker`, `PhotoField` | 저장할 때 모든 값이 한곳에 모여 있어야 해서 |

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

의존성 배열에 `[reload]`를 넣은 이유: `reload`는 `useCallback`으로 기억해 두어서, `usePick`에서는 `id`가 바뀔 때만 새로 만들어짐. 그래서 `id`가 바뀔 때만 다시 요청하고, 다른 이유로 화면이 다시 그려질 때는 요청하지 않음

**`id`가 바뀔 때 다시 요청되는 흐름**
1. `/picks/abc`를 열면 → `id`는 `"abc"` → `reload` 만들어짐 → effect 실행 → `fetchPick("abc")` 요청
2. "찜하기"를 누르면 → 화면은 다시 그려지지만 `id`가 그대로라 `reload`도 그대로 → effect 실행 안 됨 → 요청 안 함
3. 주소가 `/picks/xyz`로 바뀌면 → `id`가 `"xyz"` → `reload`가 새로 만들어짐 → effect 다시 실행 → `fetchPick("xyz")` 요청

---

## 8. 이벤트 → 상태 → 렌더링 흐름

| 이벤트 | 바뀌는 state (위치) | 화면이 바뀌는 컴포넌트 | 보이는 변화 |
|---|---|---|---|
| "작품 찾기" 클릭 | `chosen`, `step` (`pages/HomePage.jsx`) | `ChipGroup`들이 사라지고 `PickSummary`가 나타남 | 고르는 화면 → 추천 결과 |
| 하트 클릭 | `favorites` (`context/FavoriteContext.jsx`) | `FavoriteButton`, `Toast`, 찜한 작품의 `PickList` | 하트가 채워지고 알림이 뜸 |
| 기분 스티커 클릭 | `values.moods` (`components/PickForm.jsx`) | `StickerPicker`, `Poster` | 노란색으로 바뀌고 개수(1/2)와 대체 그림이 바뀜 |
| 검색·필터·정렬 변경 | `keyword`, `type`, `mood`, `sort` (`pages/PickListPage.jsx`) | `PickList`, `PickCard`, 결과가 없으면 `EmptyState` | 조건에 맞는 카드만 남음 |
| 등록 성공 | `toast` (`context/ToastContext.jsx`) + 주소 변경 | `Toast`, `PickNewPage` → `PickDetailPage` | 알림이 뜨고 상세 페이지로 이동 |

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
