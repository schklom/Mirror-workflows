import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spinner } from '@/components/ui/spinner';
import { settingsSections } from '@/components/settings/SettingsPage';

// Lazy load the page behind each route.
// These must be declared as "export default"!
const Home = lazy(() => import('@/components/Home'));
const PrivacyContent = lazy(() => import('@/components/PrivacyContent'));
const SettingsPage = lazy(() => import('@/components/settings/SettingsPage'));
const NotFound = lazy(() => import('@/components/NotFound'));

const App = () => (
  <Suspense
    fallback={
      <div className="flex h-screen items-center justify-center">
        <Spinner />
      </div>
    }
  >
    <Routes>
      <Route index element={<Home />} />

      <Route path="privacy" element={<PrivacyContent />} />

      <Route path="settings" element={<SettingsPage />}>
        <Route index element={<Navigate to={settingsSections[0].path} replace />} />
        {settingsSections.map((it) => (
          <Route path={it.path} element={it.element} />
        ))}
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default App;
