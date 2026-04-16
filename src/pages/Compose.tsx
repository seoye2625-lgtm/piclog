import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createPost } from '../lib/posts'

export function Compose() {
  const navigate = useNavigate()
  const titleId = useId()
  const bodyId = useId()
  const fileId = useId()

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const dirty = Boolean(title.trim() || body.trim() || imageFile)

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!dirty) return
      e.preventDefault()
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(imageFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [imageFile])

  const fileInputRef = useRef<HTMLInputElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)
  const bodyInputRef = useRef<HTMLTextAreaElement>(null)

  const onPickFile = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const onFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    setImageFile(f ?? null)
    setFormError(null)
    e.target.value = ''
  }, [])

  const removeImage = useCallback(() => {
    setImageFile(null)
  }, [])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (!title.trim()) {
      setFormError('제목을 입력해 주세요.')
      titleInputRef.current?.focus()
      return
    }
    if (!body.trim()) {
      setFormError('본문을 입력해 주세요.')
      bodyInputRef.current?.focus()
      return
    }
    setSubmitting(true)
    try {
      const post = await createPost({ title, body, imageFile })
      navigate(`/posts/${post.id}`, { replace: true })
    } catch (err) {
      setFormError(err instanceof Error ? err.message : '저장에 실패했습니다.')
      titleInputRef.current?.focus()
    } finally {
      setSubmitting(false)
    }
  }

  const onCancel = () => {
    if (dirty) {
      const ok = window.confirm('작성 중인 내용이 있습니다. 취소하고 나가시겠습니까?')
      if (!ok) return
    }
    navigate('/')
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 pb-24 pt-8 sm:pt-10">
      <nav aria-label="이동" className="mb-6">
        <Link
          to="/"
          className="text-sm font-medium text-[var(--color-primary)] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:rounded touch-manipulation"
        >
          ← 목록으로
        </Link>
      </nav>

      <h1 className="font-[family-name:var(--font-headline)] font-bold text-2xl text-[var(--color-on-surface)] text-pretty">
        새 글 작성
      </h1>
      <p className="mt-2 text-sm text-[var(--color-on-surface-variant)]">
        제목과 본문은 필수입니다. 이미지는 선택입니다.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-8" noValidate>
        <div>
          <label
            htmlFor={titleId}
            className="block text-sm font-semibold text-[var(--color-on-surface)] mb-2"
          >
            제목
          </label>
          <input
            ref={titleInputRef}
            id={titleId}
            name="title"
            type="text"
            autoComplete="off"
            spellCheck={true}
            placeholder="오늘의 기록…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-outline-variant)]/80 bg-white px-4 py-3 text-lg font-[family-name:var(--font-headline)] font-bold text-[var(--color-on-surface)] placeholder:text-[var(--color-outline-variant)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:border-transparent min-w-0"
          />
        </div>

        <div>
          <label
            htmlFor={bodyId}
            className="block text-sm font-semibold text-[var(--color-on-surface)] mb-2"
          >
            본문
          </label>
          <textarea
            ref={bodyInputRef}
            id={bodyId}
            name="body"
            autoComplete="off"
            spellCheck={true}
            rows={10}
            placeholder="생각이나 사진과 함께 남기고 싶은 내용을 적어 보세요…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full resize-y min-h-[200px] rounded-xl border border-[var(--color-outline-variant)]/80 bg-white px-4 py-3 text-base leading-relaxed text-[var(--color-on-surface)] placeholder:text-[var(--color-outline-variant)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:border-transparent min-w-0"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-[var(--color-on-surface)] mb-2">
            이미지 (선택)
          </span>
          <input
            id={fileId}
            ref={fileInputRef}
            type="file"
            name="image"
            accept="image/*"
            className="sr-only"
            onChange={onFileChange}
            aria-label="이미지 파일 선택"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onPickFile}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-surface-container-high)] px-4 py-2 text-sm font-medium text-[var(--color-on-surface)] transition-[background-color,transform] hover:bg-[var(--color-surface-container)] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation"
            >
              이미지 선택
            </button>
            {imageFile ? (
              <span className="text-xs text-[var(--color-on-surface-variant)] truncate max-w-[200px]">
                {imageFile.name}
              </span>
            ) : null}
          </div>

          {previewUrl ? (
            <div className="relative mt-4 overflow-hidden rounded-xl border border-[var(--color-outline-variant)]/50 bg-[var(--color-surface-container)]">
              <img
                src={previewUrl}
                alt={imageFile ? `첨부 미리보기: ${imageFile.name}` : '첨부 미리보기'}
                width={800}
                height={600}
                className="w-full h-auto max-h-[420px] object-contain"
              />
              <div className="absolute top-3 right-3">
                <button
                  type="button"
                  onClick={removeImage}
                  className="rounded-full bg-black/45 text-white p-2 backdrop-blur-sm transition-[background-color,transform] hover:bg-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation"
                  aria-label="첨부 이미지 제거"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {formError ? (
          <p className="text-sm text-red-700" role="alert">
            {formError}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-on-primary)] px-6 py-3 text-sm font-semibold transition-[background-color,opacity,transform] hover:bg-[#005862] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 touch-manipulation"
            aria-busy={submitting}
          >
            {submitting ? '등록 중…' : '등록하기'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-xl border border-[var(--color-outline-variant)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-on-surface)] transition-[background-color,transform] hover:bg-[var(--color-surface-container)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] touch-manipulation"
          >
            취소하기
          </button>
        </div>
      </form>
    </div>
  )
}
