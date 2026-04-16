import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-headline)] font-bold text-2xl text-[var(--color-on-surface)]">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-3 text-[var(--color-on-surface-variant)] text-sm">주소를 확인한 뒤 다시 시도해 주세요.</p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-xl bg-[var(--color-primary)] text-[var(--color-on-primary)] px-5 py-3 text-sm font-semibold hover:bg-[#005862] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 touch-manipulation"
      >
        PicLog 홈으로
      </Link>
    </div>
  )
}
