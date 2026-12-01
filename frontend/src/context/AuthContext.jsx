import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authAPI, setAccessToken, refreshAccessToken } from "@/lib/api";

const AUTH_CONTEXT_KEY = Symbol.for("immersilearn.AuthContext");
const AuthContext =
  globalThis[AUTH_CONTEXT_KEY] ||
  (globalThis[AUTH_CONTEXT_KEY] = createContext(null));

export const DEFAULT_STUDENT_USER = {
  id: "user-1",
  name: "Krish",
  email: "krish@immersilearn.com",
  role: "student",
  avatar: null,
  grade: "Class 10",
  language: "English",
  board: "CBSE",
  learningGoal: "3D & Spatial Concept Mastery",
  subjects: ["Biology", "Physics", "Astronomy"],
  dailyGoal: "30 mins/day",
  joinedDate: "2026-06-15",
};

export const DEFAULT_TEACHER_USER = {
  id: "teacher-1",
  name: "Dr. Rajesh Sharma",
  email: "dr.sharma@immersilearn.com",
  role: "teacher",
  avatar: null,
  designation: "Senior Biology & STEM Educator",
  institution: "Delhi Public School, R.K. Puram",
  department: "Department of Life Sciences",
  teachingGrades: ["Class 9", "Class 10", "Class 11", "NEET Foundation"],
  subjects: ["Human Anatomy", "Cell Biology", "Solar System & Space", "Physiology"],
  language: "English & Hindi",
  experience: "12+ Years",
  teacherId: "DPS-BIO-8420",
  totalStudents: 148,
  activeBatches: ["Class 10-A", "Class 10-B", "NEET Biology Foundation"],
  joinedDate: "2025-04-10",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Re-hydrate session from backend on initial mount
  useEffect(() => {
    let mounted = true;
    async function checkAuth() {
      const hasAuth = localStorage.getItem("immersilearn_auth");
      if (!hasAuth) {
        if (mounted) {
          setUser(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          const res = await authAPI.getMe();
          if (mounted && res?.user) {
            setUser(res.user);
            setIsLoading(false);
            return;
          }
        }
        if (mounted) {
          localStorage.removeItem("immersilearn_auth");
          setUser(null);
          setAccessToken(null);
          setIsLoading(false);
        }
      } catch {
        if (mounted) {
          localStorage.removeItem("immersilearn_auth");
          setUser(null);
          setAccessToken(null);
          setIsLoading(false);
        }
      }
    }
    checkAuth();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("immersilearn-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("immersilearn-user");
    }
  }, [user]);

  const login = useCallback(async (email, password, requestedRole = "student") => {
    setIsLoading(true);

    try {
      const res = await authAPI.login(email, password);
      if (res?.user && res?.accessToken) {
        localStorage.setItem("immersilearn_auth", "1");
        setAccessToken(res.accessToken);
        setUser(res.user);
        setIsLoading(false);
        return { success: true, user: res.user };
      }
      setIsLoading(false);
      return { success: false, error: "Invalid email or password" };
    } catch (apiError) {
      setIsLoading(false);
      return {
        success: false,
        error: apiError?.message || "Invalid email or password",
      };
    }
  }, []);

  const signup = useCallback(
    async (name, email, password, profileData = {}) => {
      setIsLoading(true);

      const isTeacher = profileData.role === "teacher";

      try {
        let res;
        if (isTeacher) {
          res = await authAPI.signupTeacher({
            name,
            email,
            password,
            institution: profileData.institution || "Educational Institution",
            designation: profileData.designation || "STEM Educator",
            department: profileData.department || "Life Sciences",
            teachingGrades: profileData.teachingGrades || ["Class 9", "Class 10"],
            subjects: profileData.subjects || ["Human Anatomy", "Cell Biology"],
            language: profileData.language || "English",
            teachingTools: profileData.teachingTools || ["3D Visual Models"],
            invite_code: profileData.invite_code || profileData.inviteCode || "IMMERSI-TEACH-2026",
          });
        } else {
          res = await authAPI.signupStudent({
            name,
            email,
            password,
            grade: profileData.grade || "Class 10",
            language: profileData.language || "English",
            board: profileData.board || "CBSE",
            learningGoal: profileData.learningGoal || "3D & Spatial Concept Mastery",
            subjects: profileData.subjects || ["Biology", "Physics", "Astronomy"],
            dailyGoal: profileData.dailyGoal || "30 mins/day",
            consent_research: !!profileData.consentResearch,
            join_code: profileData.join_code || profileData.joinCode || undefined,
          });
        }

        if (res?.user && res?.accessToken) {
          localStorage.setItem("immersilearn_auth", "1");
          setAccessToken(res.accessToken);
          setUser(res.user);
          setIsLoading(false);
          return { success: true, user: res.user, warning: res.warning };
        }
        setIsLoading(false);
        return { success: false, error: "Signup failed" };
      } catch (apiError) {
        setIsLoading(false);
        return {
          success: false,
          error: apiError?.message || "Signup failed",
        };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem("immersilearn_auth");
    setAccessToken(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    try {
      const res = await authAPI.updateProfile(updates);
      if (res?.user) {
        setUser(res.user);
        return;
      }
    } catch {
      // Offline fallback
    }
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  const switchRole = useCallback((newRole) => {
    setUser((prev) => {
      if (!prev) return null;
      if (newRole === "teacher") {
        return {
          ...DEFAULT_TEACHER_USER,
          id: prev.id?.startsWith("user")
            ? `teacher-${prev.id.replace("user-", "")}`
            : prev.id,
          name: prev.name?.includes("Dr.") ? prev.name : `Prof. ${prev.name}`,
          email: prev.email,
        };
      } else {
        return {
          ...DEFAULT_STUDENT_USER,
          id: prev.id?.startsWith("teacher")
            ? `user-${prev.id.replace("teacher-", "")}`
            : prev.id,
          name: prev.name?.replace("Prof. ", "").replace("Dr. ", ""),
          email: prev.email,
        };
      }
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        switchRole,
        isAuthenticated: !!user,
        isTeacher: user?.role === "teacher",
        isStudent: user?.role !== "teacher",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default AuthContext;
