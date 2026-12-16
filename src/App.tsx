import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router';
import Nav from './components/Nav';
import Contact from './components/Contact';
import { GridBackground } from './components/ui';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';
import NotFound from './pages/NotFound';

/**
 * Page addresses:
 *   /                    home page (all sections)
 *   /projects/<slug>     one project's own page (slug comes from content.ts)
 *   anything else        404 page
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function Layout() {
  return (
    <div className="bg-zinc-50 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white relative min-h-screen">
      <ScrollManager />
      <GridBackground />
      <Nav />
      <main><Outlet /></main>
      <Contact />
    </div>
  );
}

/** New page → scroll to top. Address with #section → scroll to that section. */
function ScrollManager() {
  const { pathname, hash, key, state } = useLocation();
  const noScroll = !!(state as { noScroll?: boolean } | null)?.noScroll;
  useEffect(() => {
    // Changing the project filter keeps the page where it is.
    if (noScroll) return;
    if (hash) {
      // wait one frame so the new page has rendered
      const id = requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      });
      return () => cancelAnimationFrame(id);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, noScroll]);
  return null;
}
