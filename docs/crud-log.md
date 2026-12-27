# CRUD 실행 기록 (배포 사이트)

- 배포 URL: https://all-2-1-2.vercel.app
- 실행: 2026-12-27 12:42 (한국 시간, 서버 시각은 UTC라서 9시간 늦은 03:42로 표시됨)
- 서버 확인 주소: `https://firestore.googleapis.com/v1/projects/watched-log/databases/(default)/documents/picks/HtcMLhLjfNyHH7FTt1kb`

## 1. 필수 입력 검사 (12:42:23)

빈 폼으로 "등록하기"를 누름. 화면에 나온 문구:

```
제목을 입력하세요.
어울리는 기분을 하나 이상 골라 주세요.
작품 소개를 10자 이상 입력하세요.
```

## 2. 등록 Create (12:42:24)

화면: `/picks/HtcMLhLjfNyHH7FTt1kb`로 이동, 알림 "작품을 등록했어요."
서버 응답 `200` (주요 항목):

```
title:      "CRUD 확인용 작품"
intro:      "CRUD 동작을 기록하려고 잠깐 등록한 작품이에요."
createTime: "2026-12-27T03:42:23.966060Z"
updateTime: "2026-12-27T03:42:23.966060Z"
```

## 3. 조회 Read (12:42:34 ~ 12:42:35)

- 목록 `/picks`: "전체 24" (등록 전 23), 목록에 "CRUD 확인용 작품" 있음
- 상세 `/picks/HtcMLhLjfNyHH7FTt1kb`: 주소로 새로 열어도 저장한 소개가 그대로 나옴

## 4. 수정 Update (12:42:53)

화면: 알림 "수정했어요.", 제목과 소개가 바뀜
서버 응답 `200` (주요 항목). `createTime`은 그대로이고 `updateTime`만 바뀜:

```
title:      "CRUD 확인용 작품 (수정됨)"
intro:      "수정 버튼을 눌러 제목과 소개를 바꿨어요."
createTime: "2026-12-27T03:42:23.966060Z"
updateTime: "2026-12-27T03:42:53.005278Z"
```

## 5. 삭제 Delete (12:42:55)

화면: 알림 "삭제했어요.", "전체 23"으로 돌아옴, "CRUD"로 검색하면 "찾으시는 작품이 없어요"
서버 응답:

```
code:   404
status: "NOT_FOUND"
```

## 6. 삭제한 주소 다시 열기 (12:42:56)

`/picks/HtcMLhLjfNyHH7FTt1kb`를 열면 "해당 작품을 찾을 수 없습니다."가 나옴
