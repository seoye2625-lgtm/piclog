-- PicLog — Supabase 스키마 (MVP)
-- 대시보드 SQL 편집기 또는 supabase db push 등으로 실행하세요.

-- 게시글
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid (),
  title text not null,
  body text not null,
  image_url text,
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx on public.posts (created_at desc);

alter table public.posts enable row level security;

-- 익명(anon)도 읽기·쓰기 가능 — 로그인 없는 공개 보드용 MVP
-- 프로덕션에서는 insert/update 정책을 좁히거나 Edge Function으로 검증하는 것을 권장합니다.
create policy "posts_select_public" on public.posts for select using (true);

create policy "posts_insert_public" on public.posts for insert with check (true);

-- 이미지 저장소
insert into storage.buckets (id, name, public)
  values ('post-images', 'post-images', true)
on conflict (id) do nothing;

-- Storage: 공개 읽기
create policy "post_images_read_public"
  on storage.objects for select
  using (bucket_id = 'post-images');

-- Storage: 익명 업로드 (MVP). 파일 크기·MIME 제한은 대시보드 또는 별도 정책으로 추가하세요.
create policy "post_images_insert_public"
  on storage.objects for insert
  with check (bucket_id = 'post-images');

-- 선택: 삭제는 막거나 인증된 사용자만 허용
-- create policy "post_images_delete_none" on storage.objects for delete using (false);
