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

- `/` 홈 (골라 줘)
- `/picks` 전체 작품
- `/picks/:id` 작품 상세
- `/picks/new` 작품 등록 (로그인 필요)
- `/picks/:id/edit` 작품 수정 (로그인 필요)
- `/favorites` 찜한 작품
- `/login` 로그인, `/signup` 회원가입
- `*` Not Found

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
- **lib:** 화면과 상관없는 함수. Firebase와 통신하는 코드는 `pickApi.js`와 `authApi.js`에만 있음

---

## 6. 주요 재사용 컴포넌트

- `Button`, `Input`, `TextArea`, `Select`, `SearchInput`, `ChipGroup`(하나 고르기), `TypeTabs`(종류 탭), `StickerPicker`(여러 개 고르기)
- `Loading`, `PickSkeleton`(목록 로딩), `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 모든 페이지가 같이 씀
- `Poster`(사진이 없으면 기분 이모지 그림), `MoodTags`, `FavoriteButton`
- `PickCard`, `PickList`, `PickSummary`(추천 결과·상세 공용), `PickForm`(추가·수정 공용), `PhotoField`
- `AuthForm`(로그인·회원가입 공용), `ProfileMenu`

---

## 7. 상태 관리

- **폼 입력 (controlled input):** `PickForm`의 `values` state
- **상태 끌어올리기:** 기분과 사진 값은 `PickForm`이 가지고, `StickerPicker`와 `PhotoField`에는 값과 `onChange`만 내려 줌
- **목록·상세 데이터 + 로딩/에러:** 커스텀 훅 `usePicks()`, `usePick(id)`
- **전역 상태:** 로그인 사용자, 알림, 찜한 작품

### useEffect와 데이터 요청

- `usePicks()`: 화면이 처음 나타날 때 한 번 요청
- `usePick(id)`: 주소의 `id`가 바뀔 때 요청

---

## 8. 이벤트 → 상태 → 렌더링 흐름

1. **"작품 찾기" 클릭** → `chosen`과 `step` 변경 → 고르는 화면이 추천 결과로 바뀜
2. **하트 클릭** → `favorites` 변경 → 하트가 채워지고 알림이 뜸
3. **기분 스티커 클릭** → `moods` 배열 변경 → 노란색으로 바뀌고 개수(1/2)가 바뀜
4. **필터·정렬·검색 변경** → `useMemo`로 거른 목록이 다시 그려짐
5. **저장 성공** → 알림 표시 + 상세로 이동

---

## 9. 보너스

- **전역 상태:** `AuthContext`(로그인 사용자), `ToastContext`(알림), `FavoriteContext`(찜)
- **메모이제이션:** `useMemo`(필터·정렬), `useCallback`(reload), `React.memo`(`PickCard`)
- **인증:** Firebase Auth 로그인, `ProtectedRoute`로 보호 라우트. `firestore.rules`에서도 자기가 등록한 작품만 고치고 지우게 막음

---

## 10. 사진 출처

- 사진 출처는 작품마다 상세 페이지에 적어 둡니다. 비상업용 학습 프로젝트입니다.
