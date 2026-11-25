import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import ErrorBoundary from "@/components/common/ErrorBoundary";

import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import DashboardPage from "@/pages/DashboardPage";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Code-split heavy pages for production bundle optimization
const MyCoursesPage = lazy(() => import("@/pages/MyCoursesPage"));
const ExplorePage = lazy(() => import("@/pages/ExplorePage"));
const CourseDetailPage = lazy(() => import("@/pages/CourseDetailPage"));
const LessonPage = lazy(() => import("@/pages/LessonPage"));
const ARPage = lazy(() => import("@/pages/ARPage"));
const VRPage = lazy(() => import("@/pages/VRPage"));
const QuizPage = lazy(() => import("@/pages/QuizPage"));
const ProgressPage = lazy(() => import("@/pages/ProgressPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));

// Teacher Pages
const TeacherDashboardPage = lazy(() => import("@/pages/teacher/TeacherDashboardPage"));
const TeacherStudentsPage = lazy(() => import("@/pages/teacher/TeacherStudentsPage"));
const TeacherCoursesPage = lazy(() => import("@/pages/teacher/TeacherCoursesPage"));
const TeacherQuizzesPage = lazy(() => import("@/pages/teacher/TeacherQuizzesPage"));
const TeacherAssignmentsPage = lazy(() => import("@/pages/teacher/TeacherAssignmentsPage"));
const TeacherAnalyticsPage = lazy(() => import("@/pages/teacher/TeacherAnalyticsPage"));
const TeacherProfilePage = lazy(() => import("@/pages/teacher/TeacherProfilePage"));

function RouteSuspenseFallback() {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full p-8">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-muted-foreground font-medium">Loading content...</p>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-muted-foreground">Verifying session...</p>
        </div>
      </div>
    );
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function TeacherRoute({ children }) {
  const { isTeacher } = useAuth();
  if (!isTeacher) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function RoleBasedDashboard() {
  const { isTeacher } = useAuth();
  if (isTeacher) {
    return <Navigate to="/teacher/dashboard" replace />;
  }
  return <DashboardPage />;
}

function AppRoutes() {
  return (
    <Suspense fallback={<RouteSuspenseFallback />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Protected Routes with Dashboard Layout */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Student Routes */}
          <Route path="/dashboard" element={<RoleBasedDashboard />} />
          <Route path="/dashboard/courses" element={<MyCoursesPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/course/:courseId" element={<CourseDetailPage />} />
          <Route path="/lesson/:courseId/:lessonId" element={<LessonPage />} />
          <Route path="/ar/:courseId/:lessonId" element={<ARPage />} />
          <Route path="/vr/:courseId/:lessonId" element={<VRPage />} />
          <Route path="/quiz/:courseId/:quizId" element={<QuizPage />} />
          <Route path="/quiz/custom/:quizId" element={<QuizPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Teacher Routes */}
          <Route
            path="/teacher/dashboard"
            element={
              <TeacherRoute>
                <TeacherDashboardPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/students"
            element={
              <TeacherRoute>
                <TeacherStudentsPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/courses"
            element={
              <TeacherRoute>
                <TeacherCoursesPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/quizzes"
            element={
              <TeacherRoute>
                <TeacherQuizzesPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/assignments"
            element={
              <TeacherRoute>
                <TeacherAssignmentsPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/analytics"
            element={
              <TeacherRoute>
                <TeacherAnalyticsPage />
              </TeacherRoute>
            }
          />
          <Route
            path="/teacher/profile"
            element={
              <TeacherRoute>
                <TeacherProfilePage />
              </TeacherRoute>
            }
          />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ProgressProvider>
            <TooltipProvider>
              <AppRoutes />
              <Toaster />
            </TooltipProvider>
          </ProgressProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
