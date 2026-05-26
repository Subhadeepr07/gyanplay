import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SWRConfig } from 'swr';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { GameProvider } from './context/GameContext';
import ProtectedRoute from './components/ProtectedRoute';
import { swrFetcher } from './utils/api';

// Lazy-loaded pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const StudentLogin = lazy(() => import('./pages/StudentLogin'));
const TeacherLogin = lazy(() => import('./pages/TeacherLogin'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const SubjectPage = lazy(() => import('./pages/SubjectPage'));
const LevelPage = lazy(() => import('./pages/LevelPage'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'));
const TeacherDashboard = lazy(() => import('./pages/TeacherDashboard'));

// Global loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0f0e17]">
    <div className="text-center">
      <div className="text-6xl mb-4 animate-bounce">🎓</div>
      <div className="text-white text-lg font-bold animate-pulse">लोड हो रहा है...</div>
      <div className="mt-4 flex gap-1 justify-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-purple-500"
            style={{ animation: `bounce 1s infinite`, animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  </div>
);

const App = () => {
  return (
    <SWRConfig
      value={{
        fetcher: swrFetcher,
        revalidateOnFocus: false,
        shouldRetryOnError: false,
        errorRetryCount: 2,
      }}
    >
      <AuthProvider>
        <GameProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login/student" element={<StudentLogin />} />
                <Route path="/login/teacher" element={<TeacherLogin />} />

                {/* Student Protected */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <StudentDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/subject/:id"
                  element={
                    <ProtectedRoute>
                      <SubjectPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/level/:id"
                  element={
                    <ProtectedRoute>
                      <LevelPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/leaderboard"
                  element={
                    <ProtectedRoute>
                      <LeaderboardPage />
                    </ProtectedRoute>
                  }
                />

                {/* Teacher Protected */}
                <Route
                  path="/teacher"
                  element={
                    <ProtectedRoute requireTeacher>
                      <TeacherDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>

          {/* Global Toast Notifications */}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'rgba(30,20,50,0.95)',
                color: '#ffffff',
                border: '1px solid rgba(217,70,239,0.3)',
                borderRadius: '16px',
                fontFamily: "'Baloo 2', sans-serif",
                fontWeight: '600',
                fontSize: '15px',
                backdropFilter: 'blur(12px)',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: 'white' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: 'white' },
              },
            }}
          />
        </GameProvider>
      </AuthProvider>
    </SWRConfig>
  );
};

export default App;
