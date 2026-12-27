# 오늘 한편 (코디세이 미션 1-2)

> 오늘의 기분에 딱 맞는 한 편.

지금 기분을 고르면 **어울리는 영화·드라마·애니를 하나 추천해 주는** React SPA입니다.
작품 정보는 Firebase(Firestore)에 저장되어 **등록·조회·수정·삭제(CRUD)** 할 수 있습니다. 추천은 로그인 없이 누구나 받을 수 있고, 작품을 등록·수정·삭제하는 관리 기능은 로그인해야 보입니다.

- 배포 URL: https://all-2-1-2.vercel.app
- 저장소: https://github.com/m00n240/all.2.1.2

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

주소가 바뀌면 `App.jsx`의 `<Routes>`가 주소에 맞는 페이지를 골라 `Layout`(헤더·메뉴) 안에 그립니다.
예: 카드를 클릭 → 주소가 `/picks/abc`로 바뀜 → `PickDetailPage`가 나타남 → `useParams()`로 `abc`를 꺼내 그 작품을 불러옴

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

### 배포 사이트에서 CRUD 동작 확인

https://all-2-1-2.vercel.app 에서 임시 작품을 하나 등록하고 지우면서 캡처한 화면입니다. (2026-12-27)

| 1. 등록: 폼 작성 | 2. 조회: 등록 후 상세 |
|---|---|
| ![등록 폼](docs/crud-1-create.jpg) | ![등록된 작품 상세](docs/crud-2-read.jpg) |
| **3. 수정: 제목과 소개를 바꾸고 저장** | **4. 삭제: 삭제 후 검색하면 없음** |
| ![수정된 작품 상세](docs/crud-3-update.jpg) | ![삭제 후 목록](docs/crud-4-delete.jpg) |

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

**나눈 기준**
- **pages:** 데이터를 불러오고 상태를 가진 화면
- **components:** 받은 props대로 그리는 조각. 여러 페이지에서 다시 씀
- **hooks:** "데이터 요청 + 로딩/에러 상태"를 페이지 밖으로 꺼낸 것
  - 이유: 목록이 필요한 페이지가 3개(홈, 전체 작품, 찜한 작품)라서, 훅이 없으면 같은 요청 코드를 3번 써야 함
  - 페이지는 "무엇을 보여 줄지", 훅은 "데이터를 어떻게 가져올지"를 맡음
- **lib:** 화면과 상관없는 함수. Firebase와 통신하는 코드는 `pickApi.js`와 `authApi.js`에만 있음

---

## 6. 주요 재사용 컴포넌트

**쪼갠 기준:** 여러 곳에서 쓰는 것, 하는 일이 하나인 것
- 공용 UI: 작품과 상관없이 어디서나 쓸 수 있는 것 (`Button`, `Input`, `EmptyState` 등)
- 작품용 UI: 작품 데이터를 받아 그리는 것 (`PickCard`, `PickSummary`, `PickForm` 등)

**목록**
- `Button`, `Input`, `TextArea`, `Select`, `SearchInput`, `ChipGroup`(하나 고르기), `TypeTabs`(종류 탭), `StickerPicker`(여러 개 고르기)
- `Loading`, `PickSkeleton`(목록 로딩), `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 여러 페이지가 같이 씀
- `Poster`(사진이 없으면 기분 이모지 그림), `MoodTags`, `FavoriteButton`
- `PickCard`, `PickList`, `PickSummary`(추천 결과·상세 공용), `PickForm`(추가·수정 공용), `PhotoField`
- `AuthForm`(로그인·회원가입 공용), `ProfileMenu`

**상태별로 보이는 화면** (`status` 값에 따라 바뀜)

| 상태 | 컴포넌트 | 쓰는 페이지 |
|---|---|---|
| 로딩 | `PickSkeleton` | 홈, 전체 작품, 찜한 작품 |
| 로딩 | `Loading` | 상세, 수정, 로그인, 회원가입 |
| 실패 | `ErrorState` (다시 시도 버튼) | 홈, 전체 작품, 찜한 작품, 상세, 수정 |
| 비어 있음 / 없는 작품 | `EmptyState` | 홈, 전체 작품, 찜한 작품, 상세, 수정 |

---

## 7. 상태 관리

**props와 state의 차이**
- **props:** 부모가 넣어 주는 값. 받은 쪽에서 바꿀 수 없음 (예: `PickCard`가 받는 `pick`)
- **state:** 컴포넌트가 직접 기억하는 값. 바뀌면 화면이 다시 그려짐 (예: `PickListPage`의 `keyword`)
- 검색어는 검색창과 목록이 둘 다 써야 해서 부모인 `PickListPage`에 둠. 검색창에는 값을 내려 주고(하향), 글자를 치면 `onChange`로 알려 받음(상향)

**상태를 둔 곳**
- **폼 입력 (controlled input):** `PickForm`의 `values` state
- **상태 끌어올리기:** 기분과 사진 값은 `PickForm`이 가지고, `StickerPicker`와 `PhotoField`에는 값과 `onChange`만 내려 줌
- **목록·상세 데이터 + 로딩/에러:** 커스텀 훅 `usePicks()`, `usePick(id)`
- **전역 상태:** 로그인 사용자, 알림, 찜한 작품

### useEffect와 데이터 요청

| | `usePicks()` | `usePick(id)` |
|---|---|---|
| 가져오는 것 | 작품 목록 | 작품 하나 |
| 언제 요청하나 | 화면이 처음 나타날 때 한 번 | 처음 한 번 + 주소의 `id`가 바뀔 때마다 |
| 없는 경우 | 빈 배열 → 빈 상태 화면 | `notfound` → "찾을 수 없습니다" |

의존성 배열에 `[reload]`를 넣은 이유: `reload`는 `useCallback`으로 기억해 두어서, `usePick`에서는 `id`가 바뀔 때만 새로 만들어짐. 그래서 `id`가 바뀔 때만 다시 요청하고, 다른 이유로 화면이 다시 그려질 때는 요청하지 않음

---

## 8. 이벤트 → 상태 → 렌더링 흐름

1. **"작품 찾기" 클릭** → `chosen`과 `step` 변경 → 고르는 화면이 추천 결과로 바뀜 (`pages/HomePage.jsx`)
2. **하트 클릭** → `favorites` 변경 → 하트가 채워지고 알림이 뜸 (`context/FavoriteContext.jsx`)
3. **기분 스티커 클릭** → `moods` 배열 변경 → 노란색으로 바뀌고 개수(1/2)가 바뀜 (`components/PickForm.jsx`)
4. **필터·정렬·검색 변경** → `useMemo`로 거른 목록이 다시 그려짐 (`pages/PickListPage.jsx`)
5. **저장 성공** → 알림 표시 + 주소가 상세로 바뀌며 상세 페이지가 나타남 (`pages/PickNewPage.jsx`)

---

## 9. 보너스

- **전역 상태:** `AuthContext`(로그인 사용자), `ToastContext`(알림), `FavoriteContext`(찜)
- **메모이제이션:** `useMemo`(필터·정렬), `useCallback`(reload), `React.memo`(`PickCard`)
- **인증:** Firebase Auth 로그인, `ProtectedRoute`로 보호 라우트. `firestore.rules`에서도 자기가 등록한 작품만 고치고 지우게 막음

---

## 10. 사진 출처

- 사진 출처는 작품마다 상세 페이지에 적어 둡니다. 비상업용 학습 프로젝트입니다.
