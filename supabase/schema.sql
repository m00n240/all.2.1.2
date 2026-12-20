-- Supabase 대시보드 > SQL Editor 에 붙여 넣고 Run 하세요.
-- 공부 기록(studies) 테이블 1개만 사용합니다.

create table if not exists public.studies (
  id          bigint generated always as identity primary key,
  title       text        not null,             -- 제목 (필수)
  subject     text        not null,             -- 과목 (필수)
  content     text        not null,             -- 공부한 내용 (필수)
  minutes     integer     not null default 0,   -- 공부 시간(분)
  studied_on  date        not null default current_date, -- 공부한 날짜
  created_at  timestamptz not null default now()
);

-- 로그인 없이 쓰는 과제용 설정: 누구나 읽기/쓰기 가능
-- (권한 설계는 이번 과제의 필수 범위가 아님)
alter table public.studies enable row level security;

drop policy if exists "public read"   on public.studies;
drop policy if exists "public insert" on public.studies;
drop policy if exists "public update" on public.studies;
drop policy if exists "public delete" on public.studies;

create policy "public read"   on public.studies for select using (true);
create policy "public insert" on public.studies for insert with check (true);
create policy "public update" on public.studies for update using (true) with check (true);
create policy "public delete" on public.studies for delete using (true);

-- 예시 데이터 (원하면 같이 실행)
insert into public.studies (title, subject, content, minutes, studied_on) values
  ('시맨틱 태그 정리', 'HTML', 'header, nav, main, section, article, footer의 역할을 정리했다.', 40, current_date - 3),
  ('Flexbox와 Grid 비교', 'CSS', '한 방향 배치는 Flexbox, 가로·세로 칸 나누기는 Grid.', 60, current_date - 2),
  ('useEffect 의존성 배열', 'React', '의존성 값이 바뀔 때마다 effect가 다시 실행된다.', 90, current_date - 1);
