import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PostCard } from '../components/PostCard'
import { listPosts, type PostRecord } from '../lib/posts'

export function Home() {
  const [posts, setPosts] = useState<PostRecord[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await listPosts()
        if (!cancelled) setPosts(data)
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '목록을 불러오지 못했습니다.')
          setPosts([])
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 pt-8 sm:pt-12">
      <header className="text-center sm:text-left">
        <h1
          className="font-[family-name:var(--font-headline)] font-extrabold text-3xl sm:text-4xl text-[var(--color-on-surface)] tracking-tight text-pretty"
          translate="no"
        >
          PicLog
        </h1>
        <p className="mt-3 text-[var(--color-on-surface-variant)] text-base sm:text-lg max-w-md mx-auto sm:mx-0 leading-relaxed">
          글과 이미지를 가볍게 기록하는 공간
        </p>
        <div className="mt-8 flex justify-center sm:justify-start">
          <Link
            to="/write"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-on-primary)] px-5 py-3 text-sm font-semibold shadow-sm transition-[background-color,transform] hover:bg-[#005862] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 touch-manipulation"
          >
            글 작성하기
          </Link>
        </div>
      </header>

      <section className="mt-12" aria-labelledby="recent-posts-heading">
        <h2
          id="recent-posts-heading"
          className="font-[family-name:var(--font-headline)] font-semibold text-lg text-[var(--color-on-surface)] mb-4"
        >
          최근 기록
        </h2>

        {error ? (
          <p className="text-red-700 text-sm" role="alert">
            {error}
          </p>
        ) : null}

        {posts === null ? (
          <p className="text-[var(--color-on-surface-variant)]" aria-live="polite">
            불러오는 중…
          </p>
        ) : posts.length === 0 ? (
          <div
            className="rounded-2xl border border-dashed border-[var(--color-outline-variant)] bg-white/60 px-6 py-12 text-center text-[var(--color-on-surface-variant)]"
            role="status"
          >
            <p className="font-medium text-[var(--color-on-surface)]">아직 기록이 없습니다</p>
            <p className="mt-2 text-sm">첫 글을 작성해 보세요.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-5 list-none m-0 p-0">
            {posts.map((post) => (
              <li key={post.id}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
