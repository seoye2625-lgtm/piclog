import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPost, type PostRecord } from '../lib/posts'
import { formatPostDate } from '../lib/format'

export function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState<PostRecord | null | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setPost(null)
      return
    }
    let cancelled = false
    ;(async () => {
      try {
        const p = await getPost(id)
        if (!cancelled) setPost(p)
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '불러오지 못했습니다.')
          setPost(null)
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  if (post === undefined) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-[var(--color-on-surface-variant)]" aria-live="polite">
        불러오는 중…
      </div>
    )
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-[var(--color-on-surface)]" role="alert">
          {error ?? '글을 찾을 수 없습니다.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex text-sm font-semibold text-[var(--color-primary)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded touch-manipulation"
        >
          목록으로 돌아가기
        </Link>
      </div>
    )
  }

  const hasImage = Boolean(post.image_url)

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 pb-20 pt-8 sm:pt-10">
      <nav aria-label="이동" className="mb-8">
        <Link
          to="/"
          className="inline-flex text-sm font-semibold text-[var(--color-primary)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded touch-manipulation"
        >
          ← 목록으로 돌아가기
        </Link>
      </nav>

      <header className="border-b border-[var(--color-outline-variant)]/50 pb-6">
        <h1 className="font-[family-name:var(--font-headline)] font-extrabold text-2xl sm:text-3xl text-[var(--color-on-surface)] text-pretty tracking-tight">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-[var(--color-on-surface-variant)] tabular-nums">
          {formatPostDate(post.created_at)}
        </p>
      </header>

      {hasImage ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-outline-variant)]/40 bg-[var(--color-surface-container)] shadow-sm">
          <img
            src={post.image_url!}
            alt={`${post.title} 첨부 이미지`}
            width={1200}
            height={900}
            decoding="async"
            className="w-full h-auto max-h-[min(70vh,560px)] object-contain mx-auto"
          />
        </div>
      ) : null}

      <div
        className={['prose-p:my-4 text-[var(--color-on-surface)] leading-[1.75] text-base break-words', hasImage ? 'mt-8' : 'mt-10'].join(
          ' ',
        )}
      >
        {post.body.split('\n').map((para, i) => (
          <p key={i} className="whitespace-pre-wrap">
            {para || '\u00a0'}
          </p>
        ))}
      </div>
    </article>
  )
}
