import { Link } from 'react-router-dom'
import type { PostRecord } from '../lib/posts'
import { formatPostDate, previewBody } from '../lib/format'

type Props = {
  post: PostRecord
}

export function PostCard({ post }: Props) {
  const hasImage = Boolean(post.image_url)

  return (
    <article
      className={[
        'group rounded-2xl border border-[var(--color-outline-variant)]/40 bg-white shadow-[0_8px_32px_rgba(42,52,54,0.04)] transition-[transform,box-shadow] motion-safe:duration-200',
        'hover:shadow-[0_12px_40px_rgba(42,52,54,0.08)] motion-safe:hover:-translate-y-0.5',
      ].join(' ')}
    >
      <Link
        to={`/posts/${post.id}`}
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 rounded-2xl block overflow-hidden touch-manipulation"
      >
        {hasImage ? (
          <div className="grid min-[480px]:grid-cols-[minmax(0,1fr)_160px] gap-0">
            <div className="p-5 min-w-0 flex flex-col justify-center">
              <h2 className="font-[family-name:var(--font-headline)] font-bold text-lg text-[var(--color-on-surface)] text-pretty tracking-tight">
                {post.title}
              </h2>
              <p className="mt-2 text-[var(--color-on-surface-variant)] text-sm leading-relaxed line-clamp-3 break-words">
                {previewBody(post.body)}
              </p>
              <p className="mt-4 text-xs text-[var(--color-outline-variant)] tabular-nums">
                {formatPostDate(post.created_at)}
              </p>
            </div>
            <div className="relative aspect-[4/3] min-h-[120px] bg-[var(--color-surface-container)] min-[480px]:aspect-auto min-[480px]:min-h-[140px]">
              <img
                src={post.image_url!}
                alt={`${post.title} 첨부 이미지`}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="p-6 min-w-0 border-l-4 border-[var(--color-primary)]/25 bg-gradient-to-br from-white to-[var(--color-primary-container)]/20">
            <h2 className="font-[family-name:var(--font-headline)] font-bold text-xl text-[var(--color-on-surface)] text-pretty tracking-tight">
              {post.title}
            </h2>
            <p className="mt-3 text-[var(--color-on-surface-variant)] leading-relaxed line-clamp-4 break-words">
              {previewBody(post.body, 180)}
            </p>
            <p className="mt-5 text-xs text-[var(--color-outline-variant)] tabular-nums">
              {formatPostDate(post.created_at)}
            </p>
          </div>
        )}
      </Link>
    </article>
  )
}
