import { Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppShell } from './components/AppShell';

const Screen00 = lazy(() => import('./screens/Screen00'));
const Screen01 = lazy(() => import('./screens/Screen01'));
const Screen02 = lazy(() => import('./screens/Screen02'));
const Screen03 = lazy(() => import('./screens/Screen03'));
const Screen04 = lazy(() => import('./screens/Screen04'));
const Screen05 = lazy(() => import('./screens/Screen05'));
const Screen06 = lazy(() => import('./screens/Screen06'));
const Screen07 = lazy(() => import('./screens/Screen07'));

export default function App() {
  return (
    <AppShell>
      <Suspense fallback={<div className="p-12 text-ink-light font-mono text-sm">Loading section…</div>}>
        <Routes>
          <Route path="/" element={<Navigate to="/00-brief" replace />} />
          <Route path="/00-brief" element={<Screen00 />} />
          <Route path="/01-control-room" element={<Screen01 />} />
          <Route path="/02-why-they-return" element={<Screen02 />} />
          <Route path="/03-ads-after-returns" element={<Screen03 />} />
          <Route path="/04-one-order" element={<Screen04 />} />
          <Route path="/05-stop-it" element={<Screen05 />} />
          <Route path="/06-actions" element={<Screen06 />} />
          <Route path="/07-method" element={<Screen07 />} />
          <Route path="*" element={<Navigate to="/00-brief" replace />} />
        </Routes>
      </Suspense>
      <Analytics />
    </AppShell>
  );
}
