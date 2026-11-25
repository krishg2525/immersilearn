const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

async function request(endpoint, options = {}) {
  const url = `${API_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const config = {
    ...options,
    headers,
    credentials: "include", // for refresh token cookie
  };

  if (options.body && typeof options.body === "object" && !(options.body instanceof FormData)) {
    config.body = JSON.stringify(options.body);
  }

  try {
    let res = await fetch(url, config);

    // Auto-refresh token on 401 if not already requesting auth refresh/login
    if (res.status === 401 && !endpoint.includes("/auth/login") && !endpoint.includes("/auth/refresh")) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        headers["Authorization"] = `Bearer ${accessToken}`;
        res = await fetch(url, { ...config, headers });
      }
    }

    if (res.status === 204) {
      return null;
    }

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const error = new Error(data?.detail || res.statusText || "Request failed");
      error.status = res.status;
      error.code = data?.code;
      throw error;
    }

    if (data && typeof data === "object" && data.data !== undefined) {
      return { ...data.data, ...(data.warning ? { warning: data.warning } : {}) };
    }

    return data;
  } catch (err) {
    throw err;
  }
}

export async function refreshAccessToken() {
  try {
    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (!res.ok) {
      accessToken = null;
      return false;
    }
    const data = await res.json().catch(() => null);
    const token = data?.data?.accessToken || data?.accessToken;
    if (token) {
      accessToken = token;
      return true;
    }
    return false;
  } catch {
    accessToken = null;
    return false;
  }
}

export const api = {
  get: (endpoint, options) => request(endpoint, { ...options, method: "GET" }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: "POST", body }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: "PUT", body }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: "PATCH", body }),
  delete: (endpoint, options) => request(endpoint, { ...options, method: "DELETE" }),
};

// ─── Domain API Helpers ──────────────────────────

export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  signupStudent: (data) => api.post("/auth/signup/student", data),
  signupTeacher: (data) => api.post("/auth/signup/teacher", data),
  logout: () => api.post("/auth/logout"),
  getMe: () => api.get("/auth/me"),
  updateProfile: (data) => api.patch("/auth/me", data),
  changePassword: (data) => api.post("/auth/change-password", data),
};

export const progressAPI = {
  getProgress: () => api.get("/progress"),
  getSummary: () => api.get("/progress/summary"),
  enroll: (courseId) => api.post("/progress/enroll", { courseId }),
  updateLesson: (lessonId, data) => api.put(`/progress/lessons/${lessonId}`, data),
  setCurrentLesson: (courseId, lessonId) => api.post("/progress/current", { courseId, lessonId }),
  addLearningTime: (minutes) => api.post("/progress/time", { minutes }),
  completeCourse: (courseId) => api.post("/progress/complete-course", { courseId }),
};

export const attemptsAPI = {
  create: (data) => api.post("/attempts", data),
  list: (params) => api.get(`/attempts?${new URLSearchParams(params).toString()}`),
};

export const notesAPI = {
  get: (lessonId) => api.get(`/notes/${lessonId}`),
  save: (lessonId, data) => api.put(`/notes/${lessonId}`, data),
  list: (bookmarkedOnly = false) => api.get(`/notes?bookmarked=${bookmarkedOnly}`),
};

export const eventsAPI = {
  sendBatch: (events) => api.post("/events/batch", { events }),
};

export const teacherAPI = {
  getJoinCode: () => api.get("/teacher/me/join-code"),
  regenerateJoinCode: () => api.post("/teacher/me/join-code/regenerate"),
  getBatches: () => api.get("/teacher/batches"),
  createBatch: (data) => api.post("/teacher/batches", data),
  updateBatch: (id, data) => api.put(`/teacher/batches/${id}`, data),
  deleteBatch: (id) => api.delete(`/teacher/batches/${id}`),
  addStudent: (batchId, email) => api.post(`/teacher/batches/${batchId}/students`, { email }),
  removeStudent: (batchId, studentId) => api.delete(`/teacher/batches/${batchId}/students/${studentId}`),
  unlinkStudent: (studentId) => api.delete(`/teacher/students/${studentId}`),
  getStudents: () => api.get("/teacher/students"),
  getAnalytics: () => api.get("/teacher/analytics"),
  getAssignments: () => api.get("/teacher/assignments"),
  createAssignment: (data) => api.post("/teacher/assignments", data),
  updateAssignment: (id, data) => api.put(`/teacher/assignments/${id}`, data),
  deleteAssignment: (id) => api.delete(`/teacher/assignments/${id}`),
  exportStudentsCSV: async () => {
    const res = await fetch(`${API_URL}/teacher/export/students.csv`, {
      method: "GET",
      headers: {
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      credentials: "include",
    });
    if (!res.ok) {
      throw new Error("Failed to export students CSV");
    }
    return res.blob();
  },
};

export const studentAPI = {
  linkTeacher: (join_code) => api.post("/student/link-teacher", { join_code }),
  unlinkTeacher: () => api.post("/student/unlink-teacher"),
};

export const assessmentsAPI = {
  get: (id) => api.get(`/assessments/${id}`),
  submit: (id, answers, durationSeconds) => api.post(`/assessments/${id}/submit`, { answers, durationSeconds }),
};

export const surveysAPI = {
  submitSUS: (lessonId, answers, comments) => api.post("/surveys/sus", { lessonId, answers, comments }),
};

export const quizzesAPI = {
  create: (data) => api.post("/quizzes", data),
  getMyQuizzes: () => api.get("/quizzes/teacher/my"),
  getById: (id) => api.get(`/quizzes/${id}`),
  update: (id, data) => api.put(`/quizzes/${id}`, data),
  delete: (id) => api.delete(`/quizzes/${id}`),
  submit: (id, data) => api.post(`/quizzes/${id}/submit`, data),
};


