import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Compose } from './pages/Compose'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PostDetail } from './pages/PostDetail'

export default function App() {
  return (
    <BrowserRouter>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      >
        본문으로 건너뛰기
      </a>
      <div id="app-shell" className="min-h-dvh flex flex-col">
        <main id="main-content" className="flex-1 scroll-mt-[4.5rem] touch-manipulation">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/write" element={<Compose />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="border-t border-[var(--color-outline-variant)]/40 bg-white/80 py-4 text-center text-xs text-[var(--color-on-surface-variant)]">
          <p translate="no">
            <span className="font-semibold text-[var(--color-on-surface)]">PicLog</span>
            {' · '}
            가볍게 기록하는 공간
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}
