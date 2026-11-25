import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { getQuizById } from "@/data/quizzes";
import courses from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  BookOpen,
  Trophy,
  Clock,
  CheckCircle2,
  Target,
} from "lucide-react";

const COURSE_SHORT_NAMES = {
  "human-body": "Human Body",
  "cbse-10-life-processes": "Life Processes",
  "cbse-10-control-coordination": "Control & Coord.",
  "cbse-10-reproduction": "Reproduction",
  "cbse-10-heredity": "Heredity",
  "cbse-10-environment": "Our Environment",
  "cbse-9-cell-tissue": "Cell & Tissues",
  "cbse-9-food-resources": "Food Resources",
  "icse-10-cell-cycle": "Cell Cycle",
  "icse-10-plant-physiology": "Plant Physiology",
  "icse-10-circulatory-system": "Circulatory Sys.",
  "icse-10-excretory-system": "Excretory System",
  "icse-10-nervous-system": "Nervous System",
  "icse-10-endocrine-system": "Endocrine System",
  "solar-system": "Solar System",
  "cell-biology": "Cell Biology",
  "digestive-system": "Digestive System",
  "respiratory-system": "Respiratory System",
  "electricity-circuits": "Electric Circuits",
};

function getCourseChartName(course) {
  if (!course) return "Course";
  if (COURSE_SHORT_NAMES[course.id]) return COURSE_SHORT_NAMES[course.id];
  let clean = (course.title || "").split(/[:?]/)[0].trim().replace(/[:,\-–—]+$/, "").trim();
  if (clean.length > 18) {
    return clean.slice(0, 16).trim() + "…";
  }
  return clean || "Course";
}

const QUIZ_SHORT_NAMES = {
  "human-body-quiz": "Human Body",
  "cbse-9-cell-quiz": "Cell Diagnostic",
  "cbse-9-tissue-quiz": "Tissues Test",
  "cbse-9-food-quiz": "Food Resources",
  "cbse-10-nutrition-quick-quiz": "Nutrition",
  "cbse-10-respiration-quick-quiz": "Respiration",
  "cbse-10-circulation-quick-quiz": "Circulation",
  "cbse-10-excretion-quick-quiz": "Excretion",
  "cbse-10-lp-capstone-exam": "Life Processes",
  "cbse-10-nervous-quick-quiz": "Nervous System",
  "cbse-10-endocrine-quick-quiz": "Endocrine",
  "cbse-10-asexual-quick-quiz": "Asexual Repro",
  "cbse-10-sexual-quick-quiz": "Sexual Repro",
  "cbse-10-mendel-quick-quiz": "Mendel Laws",
  "cbse-10-sex-det-quick-quiz": "Sex Determination",
  "cbse-10-ecosystem-quick-quiz": "Ecosystem",
  "cbse-10-waste-quick-quiz": "Waste Mgmt",
};

function getQuizChartInfo(quizId, scoreData) {
  const percentage = typeof scoreData === "object" ? scoreData?.percentage ?? 0 : Number(scoreData) || 0;

  if (QUIZ_SHORT_NAMES[quizId]) {
    const quiz = getQuizById(quizId);
    return {
      name: QUIZ_SHORT_NAMES[quizId],
      fullName: quiz?.title || QUIZ_SHORT_NAMES[quizId],
      score: percentage,
    };
  }

  const quiz = getQuizById(quizId);
  if (quiz?.title) {
    let clean = quiz.title.split(/[:–—]/)[0].trim();
    clean = clean.replace(/quick quiz|checkpoint|diagnostic|assessment|quiz/gi, "").trim();
    clean = clean.replace(/[:,\-–—]+$/, "").trim();
    return {
      name: clean || quiz.title.slice(0, 16),
      fullName: quiz.title,
      score: percentage,
    };
  }

  const course = courses.find((c) => quizId.includes(c.id.replace("-", "")) || quizId.startsWith(c.id));
  if (course) {
    return {
      name: getCourseChartName(course),
      fullName: course.title,
      score: percentage,
    };
  }

  const slugClean = quizId
    .replace(/^cbse-\d+-/i, "")
    .replace(/^icse-\d+-/i, "")
    .replace(/-quick-quiz$/i, "")
    .replace(/-quiz$/i, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    name: slugClean.length > 16 ? slugClean.slice(0, 14) + "…" : slugClean,
    fullName: slugClean,
    score: percentage,
  };
}

export default function ProgressPage() {
  const { user } = useAuth();
  const { progress, getAverageQuizScore, getOverallProgress } = useProgress();

  const userGrade = (user?.grade || "Class 10").toLowerCase();
  const availableCourses = courses.filter(
    (c) => c.isAvailable !== false && (!user?.grade || c.grade?.toLowerCase() === userGrade)
  );
  const enrolledCourses = availableCourses.filter((c) => progress.enrolledCourses.includes(c.id));
  const overallProgress = getOverallProgress();
  const avgQuizScore = getAverageQuizScore();
  const learningHours = Math.round(progress.learningTime / 60);

  const availableLessonIds = new Set(
    availableCourses.flatMap((c) => getLessonsByCourse(c.id).map((l) => l.id))
  );
  const validCompletedLessons = progress.completedLessons.filter((id) => availableLessonIds.has(id));

  // Quiz scores chart data
  const quizChartData = Object.entries(progress.quizScores).map(([quizId, score]) => {
    return getQuizChartInfo(quizId, score);
  });

  // Course progress data
  const courseProgressData = enrolledCourses.map((c) => {
    const courseLessons = getLessonsByCourse(c.id);
    const total = courseLessons.length || c.totalLessons || 1;
    const completed = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
    const percent = Math.round((completed / total) * 100);
    return {
      name: getCourseChartName(c),
      fullName: c.title,
      progress: percent,
      completedLessons: completed,
      totalLessons: total,
    };
  });

  // Pie chart data
  const completedCoursesCount = progress.completedCourses.filter((id) => availableCourses.some((c) => c.id === id)).length;
  const inProgressCoursesCount = Math.max(0, enrolledCourses.length - completedCoursesCount);
  const availableUnenrolledCount = Math.max(0, availableCourses.length - enrolledCourses.length);

  const completionData = [
    { name: "Completed", value: completedCoursesCount, color: "#10b981" },
    { name: "In Progress", value: inProgressCoursesCount, color: "#6d28d9" },
    { name: "Available", value: availableUnenrolledCount, color: "#e5e7eb" },
  ].filter((d) => d.value > 0);

  const stats = [
    { label: "Overall Progress", value: `${overallProgress}%`, icon: TrendingUp, color: "text-primary" },
    { label: "Completed Courses", value: completedCoursesCount, icon: CheckCircle2, color: "text-emerald-500" },
    { label: "Lessons Completed", value: validCompletedLessons.length, icon: BookOpen, color: "text-violet-500" },
    { label: "Avg Quiz Score", value: `${avgQuizScore}%`, icon: Trophy, color: "text-amber-500" },
    { label: "Learning Time", value: `${learningHours}h`, icon: Clock, color: "text-teal-500" },
    { label: "Courses Enrolled", value: enrolledCourses.length, icon: Target, color: "text-rose-500" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      <div
        className="relative overflow-hidden rounded-md border border-border bg-card p-6 sm:p-8"
      >
        <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-1">
          Performance Analytics
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1 text-foreground">
          Analytics & Mastery Progress
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
          Comprehensive breakdown of your 3D lesson engagement, quiz attempts, and syllabus mastery.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/30 transition-all duration-300 rounded-2xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-muted/60 border border-border/60 flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground">{stat.label}</span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">{stat.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course Progress */}
        <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl rounded-2xl">
          <CardContent className="p-6">
            <h3 className="text-base font-semibold mb-4">Course Completion</h3>
            {courseProgressData.length > 0 ? (
              <ResponsiveContainer width="100%" height={Math.max(250, courseProgressData.length * 44)}>
                <BarChart data={courseProgressData} layout="vertical" margin={{ top: 8, right: 24, left: 12, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    className="text-[11px]"
                    tick={{ fill: "currentColor", opacity: 0.7 }}
                    axisLine={{ stroke: "var(--color-border)", opacity: 0.5 }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={110}
                    className="text-[11px]"
                    tick={{ fill: "currentColor", fontSize: 11, fontWeight: 500 }}
                    axisLine={{ stroke: "var(--color-border)", opacity: 0.5 }}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-border bg-card/95 backdrop-blur-md p-3 shadow-lg text-xs space-y-1">
                            <p className="font-semibold text-foreground">{data.fullName}</p>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                              <span>Progress: <strong className="text-foreground">{data.progress}%</strong></span>
                            </div>
                            <p className="text-[10px] text-muted-foreground">
                              {data.completedLessons} of {data.totalLessons} lessons completed
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="progress" fill="var(--color-primary)" radius={[0, 6, 6, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                Enroll in courses to see your progress here.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quiz Scores */}
        <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl rounded-2xl">
          <CardContent className="p-6">
            <h3 className="text-base font-semibold mb-4">Quiz Scores</h3>
            {quizChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={quizChartData}
                  margin={{ top: 12, right: 16, left: -10, bottom: quizChartData.length > 2 ? 34 : 12 }}
                >
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis
                    dataKey="name"
                    className="text-[11px]"
                    tick={{ fill: "currentColor", fontSize: 11, fontWeight: 500 }}
                    interval={0}
                    angle={quizChartData.length > 2 ? -20 : 0}
                    textAnchor={quizChartData.length > 2 ? "end" : "middle"}
                    height={quizChartData.length > 2 ? 44 : 26}
                    axisLine={{ stroke: "var(--color-border)", opacity: 0.5 }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    className="text-[11px]"
                    tick={{ fill: "currentColor", opacity: 0.7 }}
                    axisLine={{ stroke: "var(--color-border)", opacity: 0.5 }}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-border bg-card/95 backdrop-blur-md p-3 shadow-lg text-xs space-y-1">
                            <p className="font-semibold text-foreground">{data.fullName}</p>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span className="inline-block w-2 h-2 rounded-full bg-violet-500" />
                              <span>Score: <strong className="text-foreground">{data.score}%</strong></span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="score" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={26} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
                Complete quizzes to see your scores here.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Course Status Breakdown Pie Chart */}
        <Card className="border-border/50">
          <CardContent className="p-6">
            <h3 className="text-base font-semibold mb-4">Status Distribution</h3>
            <div className="h-[220px] flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={completionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {completionData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                {completionData.map((d) => (
                  <div key={d.name} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span>{d.name}: {d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course List */}
      <h3 className="text-base font-semibold mb-3">Enrolled Courses</h3>
      <div className="space-y-3">
        {enrolledCourses.length > 0 ? (
          enrolledCourses.map((course) => {
            const courseLessons = getLessonsByCourse(course.id);
            const total = courseLessons.length || course.totalLessons || 1;
            const completed = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const percent = Math.round((completed / total) * 100);
            const isCompleted = progress.completedCourses.includes(course.id);

            return (
              <Card key={course.id} className="border-border/50">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium truncate">{course.title}</h4>
                      {isCompleted && (
                        <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200 text-xs shrink-0">
                          Completed
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{completed}/{total} lessons</span>
                      <span>•</span>
                      <span>{course.subject}</span>
                    </div>
                  </div>
                  <div className="w-32 space-y-1 shrink-0">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{percent}%</span>
                    </div>
                    <Progress value={percent} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card className="border border-dashed border-border/70">
            <CardContent className="p-6 text-center text-xs text-muted-foreground">
              No enrolled courses yet. Enroll in courses to track your completion metrics and analytics here.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
