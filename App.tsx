import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AuthProvider, getHomeRouteForRole, useAuth } from '@/contexts/AuthContext';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { GisMonitorPage } from '@/pages/admin/GisMonitorPage';
import { ReportsManagementPage } from '@/pages/admin/ReportsManagementPage';
import { StaffSetupPage } from '@/pages/admin/StaffSetupPage';
import { WorkersTasksPage } from '@/pages/admin/WorkersTasksPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { CitizenDashboard } from '@/pages/citizen/CitizenDashboard';
import { MyReportsPage } from '@/pages/citizen/MyReportsPage';
import { ReportGarbagePage } from '@/pages/citizen/ReportGarbagePage';
import { NotificationsPage } from '@/pages/common/NotificationsPage';
import { ProfilePage } from '@/pages/common/ProfilePage';
import { UnauthorizedPage } from '@/pages/common/UnauthorizedPage';
import { WorkerDashboard } from '@/pages/worker/WorkerDashboard';
import { WorkerTaskDetailPage } from '@/pages/worker/WorkerTaskDetailPage';

function RootRedirect() {
  const { profile, loading } = useAuth();
  if (loading) return null;
  if (!profile) return <Navigate to="/login" replace />;
  return <Navigate to={getHomeRouteForRole(profile.role)} replace />;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Auth Routes — Login shown first when opening the website */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Citizen Routes */}
          <Route
            path="/citizen"
            element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <CitizenDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/report"
            element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <ReportGarbagePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/citizen/reports"
            element={
              <ProtectedRoute allowedRoles={['citizen']}>
                <MyReportsPage />
              </ProtectedRoute>
            }
          />

          {/* Municipal Administrator Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/cctv"
            element={<Navigate to="/admin" replace />}
          />
          <Route
            path="/admin/gis"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <GisMonitorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <ReportsManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/tasks"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <WorkersTasksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/staff"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <StaffSetupPage />
              </ProtectedRoute>
            }
          />

          {/* Cleaning Worker Routes */}
          <Route
            path="/worker"
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <WorkerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/worker/tasks/:taskId"
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <WorkerTaskDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Shared Authenticated Routes */}
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
export default App;
