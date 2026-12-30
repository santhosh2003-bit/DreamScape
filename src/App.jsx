import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';

// Each group of pages has its own stylesheet, which its layout loads only while it is on screen.
const SiteLayout = lazy(() => import('./layouts/SiteLayout'));
const CrmLayout = lazy(() => import('./layouts/CrmLayout'));
const PublicLayout = lazy(() => import('./layouts/PublicLayout'));

const Home = lazy(() => import('./pages/Home'));
const Destinations = lazy(() => import('./pages/Destinations'));
const Universities = lazy(() => import('./pages/Universities'));
const Journey = lazy(() => import('./pages/journey/Journey'));
const Community = lazy(() => import('./pages/Community'));
const Portal = lazy(() => import('./pages/Portal'));
const Crm = lazy(() => import('./pages/Crm'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PublicHome = lazy(() => import('./pages/public/PublicHome'));
const DestinationGuide = lazy(() => import('./pages/public/DestinationGuide'));

// Old file names keep working: /destinations.html#uk → /destinations#uk
const OLD_FILES = {
  'index.html': '/',
  'destinations.html': '/destinations',
  'universities.html': '/universities',
  'journey.html': '/journey',
  'community.html': '/community',
  'portal.html': '/portal',
  'crm.html': '/crm',
  'public.html': '/public-site',
  'public-guide.html': '/public-site/guide',
};

function OldFile({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={to + search + hash} replace />;
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="universities" element={<Universities />} />
          <Route path="journey" element={<Journey />} />
          <Route path="community" element={<Community />} />
          <Route path="portal" element={<Portal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="crm" element={<CrmLayout />}>
          <Route index element={<Crm />} />
        </Route>
        <Route path="public-site" element={<PublicLayout />}>
          <Route index element={<PublicHome />} />
          <Route path="guide" element={<DestinationGuide />} />
        </Route>
        {Object.entries(OLD_FILES).map(([file, to]) => <Route key={file} path={file} element={<OldFile to={to} />} />)}
      </Routes>
      <ScrollManager />
    </Suspense>
  );
}
