import { lazy, Suspense } from 'react'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { routerBasename } from './lib/paths'
import { Analytics } from './components/layout/Analytics'
import { DocumentHead } from './components/layout/DocumentHead'
import { Footer } from './components/layout/Footer'
import { MobileContactBar } from './components/layout/MobileContactBar'
import { Navbar } from './components/layout/Navbar'
import { RouteFallback } from './components/layout/RouteFallback'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { uiCopy } from './data/nav'
import { HomePage } from './pages/HomePage'

const ProjectPage = lazy(() =>
  import('./pages/ProjectPage').then((module) => ({ default: module.ProjectPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={routerBasename()}>
          <DocumentHead />
          <Analytics />
          <ScrollToTop />
          <div className="flex min-h-dvh flex-col bg-bg text-fg">
            <a className="skip-link" href="#main">
              {uiCopy.skipToContent}
            </a>
            <Navbar />
            <main id="main" className="flex-1" tabIndex={-1}>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects/:slug" element={<ProjectPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <MobileContactBar />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  )
}
