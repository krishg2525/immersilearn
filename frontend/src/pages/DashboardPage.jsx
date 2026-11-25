import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { notesAPI } from "@/lib/api";
import courses from "@/data/courses";
import { getLessonsByCourse, getLessonById } from "@/data/lessons";
import {
  BookOpen,
  GraduationCap,
  TrendingUp,
  Award,
  ArrowRight,
  Clock,
  Languages,
  School,
  Target,
  Sparkles,
  Box,
  Play,
  Layers,
  Flame,
  CheckCircle2,
  Zap,
  Bookmark,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const { progress, getAverageQuizScore, getOverallProgress } = useProgress();
  const navigate = useNavigate();
  const [savedNotes, setSavedNotes] = useState([]);

  useEffect(() => {
    let active = true;
    notesAPI
      .list(true)
      .then((res) => {
        if (active && Array.isArray(res?.notes)) {
          setSavedNotes(res.notes);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const userGrade = (user?.grade || "Class 10").toLowerCase();
  const availableCourses = courses.filter(
    (c) => c.isAvailable !== false && (!user?.grade || c.grade?.toLowerCase() === userGrade)
  );
  const enrolledCourses = availableCourses.filter((c) => progress.enrolledCourses.includes(c.id));
  const inProgress = enrolledCourses.filter((c) => !progress.completedCourses.includes(c.id));
  const recommended = availableCourses
    .filter((c) => !enrolledCourses.some((ec) => ec.id === c.id))
    .slice(0, 3);

  const availableLessonIds = new Set(
    availableCourses.flatMap((c) => getLessonsByCourse(c.id).map((l) => l.id))
  );
  const validCompletedLessons = progress.completedLessons.filter((id) => availableLessonIds.has(id));

  const stats = [
    {
      label: "Active Courses",
      value: enrolledCourses.length,
      subtext: `${progress.completedCourses.filter((id) => availableCourses.some((c) => c.id === id)).length} completed`,
      icon: BookOpen,
      color: "text-indigo-400",
      bgGradient: "from-indigo-500/10 to-indigo-500/5",
      borderGlow: "group-hover:border-indigo-500/40",
    },
    {
      label: "Lessons Mastered",
      value: validCompletedLessons.length,
      subtext: `Across ${user?.grade || "Class 10"} Modules`,
      icon: GraduationCap,
      color: "text-emerald-400",
      bgGradient: "from-emerald-500/10 to-emerald-500/5",
      borderGlow: "group-hover:border-emerald-500/40",
    },
    {
      label: "Syllabus Progress",
      value: `${getOverallProgress()}%`,
      subtext: "Overall Curriculum",
      icon: TrendingUp,
      color: "text-violet-400",
      bgGradient: "from-violet-500/10 to-violet-500/5",
      borderGlow: "group-hover:border-violet-500/40",
    },
    {
      label: "Average Quiz Score",
      value: `${getAverageQuizScore()}%`,
      subtext: "Auto-graded assessments",
      icon: Award,
      color: "text-amber-400",
      bgGradient: "from-amber-500/10 to-amber-500/5",
      borderGlow: "group-hover:border-amber-500/40",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      {/* Dynamic Header Hero Hub */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-md border border-border bg-card p-6 sm:p-8"
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/25">
                <Sparkles className="w-3.5 h-3.5" />
                3D & Spatial Learning Engine
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Flame className="w-3.5 h-3.5" />
                Active Streak: {progress.streakCount || 1} {(progress.streakCount || 1) === 1 ? "Day" : "Days"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                {user?.name || "Student"}
              </span>
            </h1>

            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Continue exploring interactive 3D anatomy, cellular structures, and physics circuits calibrated for your CBSE curriculum.
            </p>

            {/* Profile Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Badge variant="secondary" className="gap-1 text-xs bg-muted/60 text-foreground border border-border/60">
                <GraduationCap className="w-3 h-3 text-primary" /> {user?.grade || "Class 10"}
              </Badge>
              <Badge variant="secondary" className="gap-1 text-xs bg-muted/60 text-foreground border border-border/60">
                <School className="w-3 h-3 text-emerald-400" /> {user?.board || "CBSE"}
              </Badge>
              <Badge variant="secondary" className="gap-1 text-xs bg-muted/60 text-foreground border border-border/60">
                <Languages className="w-3 h-3 text-violet-400" /> {user?.language || "English"} Medium
              </Badge>
              {user?.learningGoal && (
                <Badge variant="outline" className="gap-1 text-xs text-primary border-primary/30 bg-primary/5">
                  <Target className="w-3 h-3" /> {user.learningGoal}
                </Badge>
              )}
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="shrink-0 flex sm:flex-row lg:flex-col gap-3">
            <Button
              onClick={() => navigate("/explore")}
              className="gap-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-lg shadow-primary/25 rounded-xl font-semibold"
            >
              <Box className="w-4 h-4" />
              Explore 3D Lab
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/progress")}
              className="gap-2 border-border/70 hover:bg-accent/40 rounded-xl"
            >
              <TrendingUp className="w-4 h-4 text-violet-400" />
              View Analytics
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className={`group relative overflow-hidden border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 transition-all duration-300 ${stat.borderGlow} hover:shadow-lg`}>
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${stat.bgGradient} rounded-bl-full pointer-events-none transition-transform group-hover:scale-110`} />
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-muted/60 border border-border/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">{stat.value}</p>
                  <p className="text-xs font-semibold text-foreground/90 mt-1">{stat.label}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{stat.subtext}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Continue Learning */}
      {inProgress.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Continue Learning
              </h2>
              <p className="text-xs text-muted-foreground">Pick up right where your last 3D exploration paused</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/dashboard/courses")}
              className="text-xs font-semibold hover:text-primary gap-1"
            >
              View All Enrolled <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {inProgress.map((course) => {
              const courseLessons = getLessonsByCourse(course.id);
              const totalLessons = courseLessons.length || course.totalLessons || 1;
              const completedCount = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
              const percent = Math.round((completedCount / totalLessons) * 100);

              return (
                <Card
                  key={course.id}
                  className="group relative cursor-pointer border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col justify-between"
                  onClick={() => navigate(`/course/${course.id}`)}
                >
                  <CardContent className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                          <Box className="w-3 h-3" />
                          {course.subject}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          {course.duration}
                        </span>
                      </div>

                      {/* Course Title */}
                      <h3 className="font-bold text-base text-foreground mb-1.5 group-hover:text-primary transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Progress Bar & CTA */}
                    <div className="pt-2 border-t border-border/40 space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground font-medium">
                            {completedCount} of {totalLessons} lessons
                          </span>
                          <span className="font-bold text-foreground">{percent}%</span>
                        </div>
                        <Progress value={percent} className="h-2 rounded-full" />
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Interactive 3D
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                          Resume <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="space-y-4">
          <div className="mb-2">
            <h2 className="text-xl font-bold tracking-tight text-foreground">Continue Learning</h2>
          </div>
          <Card className="border border-dashed border-border/80 bg-card/40 backdrop-blur-xl rounded-2xl">
            <CardContent className="p-8 text-center max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto mb-4 shadow-md">
                <Box className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-1.5">Ready to start your 3D journey?</h3>
              <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
                You haven&apos;t enrolled in any courses yet. Choose any topic from our interactive 3D science library to launch your first virtual lab!
              </p>
              <Button
                onClick={() => navigate("/explore")}
                className="gap-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-md font-semibold rounded-xl"
              >
                <Sparkles className="w-4 h-4" /> Explore 3D Library
              </Button>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Saved Bookmarks & Notes */}
      {savedNotes.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-primary" /> Bookmarked Lessons & Notes
              </h2>
              <p className="text-xs text-muted-foreground">Quick access to topics and personal notes you have saved for revision</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedNotes.map((item) => {
              const lessonInfo = getLessonById(item.courseId, item.lessonId);
              return (
                <Card
                  key={item.lessonId}
                  className="cursor-pointer border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 transition-all rounded-xl p-4 flex flex-col justify-between group"
                  onClick={() => navigate(`/lesson/${item.courseId}/${item.lessonId}`)}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-[11px] gap-1 text-primary border-primary/30">
                        <Bookmark className="w-3 h-3 fill-primary" /> Bookmarked
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : ""}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                      {lessonInfo?.title || item.lessonId}
                    </h3>
                    {item.text && (
                      <p className="text-xs text-muted-foreground line-clamp-2 italic bg-muted/40 p-2 rounded border border-border/40">
                        &ldquo;{item.text}&rdquo;
                      </p>
                    )}
                  </div>
                  <div className="pt-3 mt-2 border-t border-border/40 flex items-center justify-between text-xs font-medium text-primary">
                    <span>Open Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* Recommended 3D Courses */}
      {recommended.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground">Recommended 3D Modules</h2>
              <p className="text-xs text-muted-foreground">Handpicked for your class & syllabus mastery</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/explore")}
              className="text-xs font-semibold hover:text-primary gap-1"
            >
              Explore Full Library <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommended.map((course) => (
              <Card
                key={course.id}
                className="group cursor-pointer border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col justify-between"
                onClick={() => navigate(`/course/${course.id}`)}
              >
                <CardContent className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted text-foreground border border-border/60">
                        {course.subject}
                      </span>
                      <Badge variant="outline" className="text-[11px] font-medium border-border/70 text-muted-foreground">
                        {course.difficulty}
                      </Badge>
                    </div>

                    <h3 className="font-bold text-base text-foreground mb-1.5 group-hover:text-primary transition-colors leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/40">
                    <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-primary" /> {course.totalLessons} interactive lessons
                    </span>
                    {course.isAvailable ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs font-semibold group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all rounded-lg"
                      >
                        Enroll Free
                      </Button>
                    ) : (
                      <Badge variant="outline" className="text-[11px] font-medium border-border/70 text-muted-foreground bg-muted/40">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
