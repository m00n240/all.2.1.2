# 추천소 (코디세이 미션 1-2)

지금 기분을 고르면 **먼저 본 사람들이 추천한 영화·드라마·만화·웹툰 중 하나를 골라 주는** React SPA입니다.
추천은 Firebase(Firestore)에 저장되어 **등록·조회·수정·삭제(CRUD)** 할 수 있습니다. 보는 것은 누구나, 쓰는 것은 로그인한 사람만, 수정·삭제는 쓴 사람만 할 수 있습니다.

- 배포 URL: https://all-2-1-2.vercel.app
- 저장소: https://github.com/m00n240/all.2.1.2

---

## 1. 주요 기능

1. **골라 줘:** 기분을 고르고 버튼을 누르면 추천 하나를 뽑아 줌
2. **추천 목록:** 종류·기분·내가 쓴 것 필터, 정렬, 제목 검색
3. **추천하기:** 제목을 검색해서 고르면 포스터가 자동으로 들어감. 웹툰은 직접 입력하고 사진을 올림
4. **추천 상세:** 내가 쓴 추천이면 수정·삭제
5. **회원가입·로그인·로그아웃**

---

## 2. 기술 스택

- **React 18** (Vite), **React Router v6**
- **Firebase Cloud Firestore** (데이터), **Firebase Authentication** (이메일 로그인)
- **Vercel** (배포, 검색 키를 숨기는 작은 서버 함수 `api/works.js`)
- **TMDB API** (영화·드라마 정보), **카카오 책 검색 API** (만화 정보)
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

`TMDB_KEY`와 `KAKAO_KEY`는 비밀 키라서 `VITE_`를 붙이지 않습니다. `VITE_`가 붙은 값은 브라우저 코드에 들어가 누구나 볼 수 있기 때문입니다. 두 키가 없어도 직접 입력으로 추천할 수 있습니다.

**Firebase 콘솔 설정**
- Authentication → 로그인 방법에서 **이메일/비밀번호** 켜기
- Firestore → 규칙 탭에 `firestore.rules` 내용을 붙여 넣고 게시

---

## 4. 라우트 (8개)

- `/` 홈 (골라 줘)
- `/picks` 추천 목록
- `/picks/:id` 추천 상세
- `/picks/new` 추천하기 (로그인 필요)
- `/picks/:id/edit` 추천 수정 (로그인 필요)
- `/login` 로그인, `/signup` 회원가입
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
├── hooks/       ← usePicks(목록), usePick(상세), useWorks(작품 검색)
├── lib/         ← pickApi(CRUD), authApi(로그인), workApi(검색), validate(검사),
│                  image(사진 줄이기), constants, firebase
├── context/     ← 전역 상태: AuthContext(로그인 사용자), ToastContext(알림)
└── styles/global.css
```

**나눈 기준**
- **pages:** 데이터를 불러오고 상태를 가진 화면
- **components:** 받은 props대로 그리는 조각. 여러 페이지에서 다시 씀
- **hooks:** "데이터 요청 + 로딩/에러 상태"를 페이지 밖으로 꺼낸 것
- **lib:** 화면과 상관없는 함수. Firebase와 통신하는 코드는 `pickApi.js`와 `authApi.js`에만 있음

---

## 6. 주요 재사용 컴포넌트

- `Button`, `Input`, `TextArea`, `Select`, `ChipGroup`(하나 고르기), `StickerPicker`(여러 개 고르기)
- `Loading`, `ErrorState`, `EmptyState`: 로딩·에러·빈 상태를 모든 페이지가 같이 씀
- `Poster`(사진이 없으면 색 표지), `StarRating`(고르기/보기 겸용), `TypeBadge`
- `PickCard`, `PickList`, `PickForm`(추가·수정 공용), `PhotoField`
- `WorkSearch`, `WorkGrid`, `AuthForm`(로그인·회원가입 공용)

---

## 7. 상태 관리

- **폼 입력 (controlled input):** `PickForm`의 `values` state
- **상태 끌어올리기:** 별점과 기분 값은 `PickForm`이 가지고, `StarRating`과 `StickerPicker`에는 값과 `onChange`만 내려 줌
- **목록·상세·검색 데이터 + 로딩/에러:** 커스텀 훅 `usePicks()`, `usePick(id)`, `useWorks(type, keyword)`
- **전역 상태:** 로그인 사용자, 알림

### useEffect와 데이터 요청

- `usePicks()`: 화면이 처음 나타날 때 한 번 요청
- `usePick(id)`: 주소의 `id`가 바뀔 때 요청
- `useWorks(type, keyword)`: 종류나 검색어가 바뀔 때 요청. 글자를 멈춘 뒤 0.4초 기다리고, 늦게 온 옛날 결과는 정리 함수로 버림

---

## 8. 이벤트 → 상태 → 렌더링 흐름

1. **"골라 줘" 클릭** → `chosen` 변경 → 뽑힌 추천 카드가 나타남
2. **기분 선택** → `mood` 변경 → 후보 개수가 바뀜
3. **별 클릭** → `rating` 변경 → 그 개수만큼 별이 채워짐
4. **필터·정렬·검색 변경** → `useMemo`로 거른 목록이 다시 그려짐
5. **저장 성공** → 알림 표시 + 상세로 이동

---

## 9. 보너스

- **전역 상태:** `AuthContext`(로그인 사용자), `ToastContext`(알림)
- **메모이제이션:** `useMemo`(필터·정렬), `useCallback`(reload), `React.memo`(`PickCard`)
- **인증:** Firebase Auth 로그인, `ProtectedRoute`로 보호 라우트. `firestore.rules`에서도 자기 추천만 고치고 지우게 막음

---

## 10. 데이터 출처

- This product uses the TMDB API but is not endorsed or certified by TMDB.
- 만화 정보: 카카오(다음) 책 검색. 비상업용 학습 프로젝트입니다.
