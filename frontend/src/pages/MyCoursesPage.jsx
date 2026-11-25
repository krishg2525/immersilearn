import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import courses, { getSubjects } from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import {
  BookOpen,
  Search,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Compass,
  Trophy,
  Layers,
  GraduationCap,
  PlayCircle,
  X,
} from "lucide-react";

const subjectColors = {
  Biology: "bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:text-emerald-400 dark:border-emerald-800",
  Astronomy: "bg-violet-500/10 text-violet-600 border-violet-200 dark:text-violet-400 dark:border-violet-800",
  Physics: "bg-amber-500/10 text-amber-600 border-amber-200 dark:text-amber-400 dark:border-amber-800",
};

const subjectGradients = {
  Biology: "from-emerald-500/20 to-teal-500/10",
  Astronomy: "from-violet-500/20 to-indigo-500/10",
  Physics: "from-amber-500/20 to-orange-500/10",
};

export default function MyCoursesPage() {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const { progress } = useProgress();

  const activeUserGrade = (user?.grade || "Class 10").toLowerCase();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [gradeFilter, setGradeFilter] = useState(activeUserGrade);
  const [subjectFilter, setSubjectFilter] = useState("all");

  // Keep grade filter in sync if user changes grade in profile
  const [lastUserGrade, setLastUserGrade] = useState(user?.grade);
  if (user?.grade && user.grade !== lastUserGrade) {
    setLastUserGrade(user.grade);
    setGradeFilter(user.grade.toLowerCase());
  }

  const handleGradeChange = (newGrade) => {
    setGradeFilter(newGrade);
    if (newGrade !== "all" && user?.role === "student" && updateProfile) {
      const formatted = newGrade.toLowerCase() === "class 9" ? "Class 9" : "Class 10";
      if (user?.grade !== formatted) {
        updateProfile({ grade: formatted });
      }
    }
  };

  // Filter strictly for enrolled courses belonging to the user's selected grade
  const enrolledCoursesList = useMemo(() => {
    return courses.filter((course) => {
      if (course.isAvailable === false) return false;
      if (!progress.enrolledCourses.includes(course.id)) return false;
      if (gradeFilter !== "all") {
        return course.grade && course.grade.toLowerCase() === gradeFilter.toLowerCase();
      }
      return true;
    });
  }, [progress.enrolledCourses, gradeFilter]);

  const filteredEnrolledCourses = useMemo(() => {
    return enrolledCoursesList.filter((course) => {
      const courseLessons = getLessonsByCourse(course.id);
      const totalLessons = courseLessons.length || course.totalLessons || 1;
      const completedCount = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
      const isCompleted = completedCount >= totalLessons || progress.completedCourses.includes(course.id);

      const matchesSearch =
        !searchQuery ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subject.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" && isCompleted) ||
        (statusFilter === "in-progress" && !isCompleted);

      const matchesSubject = subjectFilter === "all" || course.subject === subjectFilter;

      return matchesSearch && matchesStatus && matchesSubject;
    });
  }, [enrolledCoursesList, searchQuery, statusFilter, subjectFilter, progress]);

  const completedCoursesCount = enrolledCoursesList.filter((course) => {
    const courseLessons = getLessonsByCourse(course.id);
    const totalLessons = courseLessons.length || course.totalLessons || 1;
    const completedCount = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
    return completedCount >= totalLessons || progress.completedCourses.includes(course.id);
  }).length;

  const inProgressCoursesCount = Math.max(0, enrolledCoursesList.length - completedCoursesCount);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "all" ||
    gradeFilter !== activeUserGrade ||
    subjectFilter !== "all";

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setGradeFilter(activeUserGrade);
    setSubjectFilter("all");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/50 pb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
              <BookOpen className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              My Courses
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Manage and resume your enrolled interactive 3D science courses and track your curriculum progress.
          </p>
        </div>

        <Button
          onClick={() => navigate("/explore")}
          className="gap-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-sm font-semibold rounded-xl text-xs sm:text-sm h-10 self-start sm:self-auto shrink-0"
        >
          <Compass className="w-4 h-4" /> Explore 3D Library
        </Button>
      </motion.div>

      {/* Summary KPI Badges */}
      {enrolledCoursesList.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Total Enrolled</p>
                <p className="text-xl font-bold text-foreground">{enrolledCoursesList.length}</p>
              </div>
            </div>
          </Card>

          <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                <PlayCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">In Progress</p>
                <p className="text-xl font-bold text-foreground">{inProgressCoursesCount}</p>
              </div>
            </div>
          </Card>

          <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Completed</p>
                <p className="text-xl font-bold text-foreground">{completedCoursesCount}</p>
              </div>
            </div>
          </Card>

          <Card className="border border-white/[0.08] bg-card/60 backdrop-blur-xl p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-violet-500/10 text-violet-500">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Board Standard</p>
                <p className="text-xl font-bold text-foreground">{user?.board || "CBSE"}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* If user has enrolled courses, show search & filter tools */}
      {enrolledCoursesList.length > 0 && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search your enrolled courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            {/* Grade Filter */}
            <Select value={gradeFilter} onValueChange={handleGradeChange}>
              <SelectTrigger className="w-[130px] h-9">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="class 10">Class 10</SelectItem>
                <SelectItem value="class 9">Class 9</SelectItem>
                {user?.role === "teacher" && <SelectItem value="all">All Classes</SelectItem>}
              </SelectContent>
            </Select>

            {/* Subject Filter */}
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="w-[130px] h-9">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {getSubjects().map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-9 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5 mr-1" /> Clear
              </Button>
            )}

            <span className="ml-auto text-xs font-semibold text-muted-foreground">
              Showing {filteredEnrolledCourses.length} of {enrolledCoursesList.length} enrolled
            </span>
          </div>
        </div>
      )}

      {/* Main Course Grid */}
      {enrolledCoursesList.length > 0 ? (
        filteredEnrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEnrolledCourses.map((course, index) => {
              const courseLessons = getLessonsByCourse(course.id);
              const totalLessons = courseLessons.length || course.totalLessons || 1;
              const completedCount = courseLessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;
              const percent = Math.min(100, Math.round((completedCount / totalLessons) * 100));
              const isCompleted = percent === 100 || progress.completedCourses.includes(course.id);

              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <Card
                    className="group cursor-pointer border border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col justify-between h-full"
                    onClick={() => navigate(`/course/${course.id}`)}
                  >
                    <div>
                      {/* Gradient Banner Header */}
                      <div
                        className={`h-32 bg-gradient-to-br ${
                          subjectGradients[course.subject] || "from-primary/20 to-primary/5"
                        } flex items-center justify-center relative overflow-hidden`}
                      >
                        <BookOpen className="w-12 h-12 text-foreground/15 group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px]" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                          {course.board && (
                            <Badge
                              variant="secondary"
                              className="bg-primary/20 text-primary border-primary/30 text-[11px] font-bold"
                            >
                              {course.board}
                            </Badge>
                          )}
                          <Badge
                            variant="secondary"
                            className={`${subjectColors[course.subject] || ""} text-xs font-semibold`}
                          >
                            {course.subject}
                          </Badge>
                          {course.grade && (
                            <Badge variant="outline" className="text-xs bg-background/70 backdrop-blur-md">
                              {course.grade}
                            </Badge>
                          )}
                        </div>

                        {/* Status Chip */}
                        <div className="absolute top-3 right-3 z-10">
                          {isCompleted ? (
                            <Badge className="bg-emerald-500 text-white font-semibold text-[11px] gap-1 shadow-sm">
                              <CheckCircle2 className="w-3 h-3" /> Completed
                            </Badge>
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-background/80 backdrop-blur-md text-foreground font-semibold text-[11px] gap-1 border-primary/30"
                            >
                              <PlayCircle className="w-3 h-3 text-primary" /> In Progress
                            </Badge>
                          )}
                        </div>
                      </div>

                      <CardContent className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-base text-foreground mb-1.5 group-hover:text-primary transition-colors leading-snug">
                            {course.title}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
                            {course.description}
                          </p>

                          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                            <span className="flex items-center gap-1 font-medium">
                              <Clock className="w-3.5 h-3.5" />
                              {course.duration}
                            </span>
                            <span className="flex items-center gap-1 font-medium">
                              <Layers className="w-3.5 h-3.5 text-primary" />
                              {courseLessons.length || course.totalLessons} Lessons
                            </span>
                          </div>
                        </div>

                        {/* Progress Section */}
                        <div className="pt-3 border-t border-border/40 space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground font-medium">
                              {completedCount} of {totalLessons} lessons completed
                            </span>
                            <span className="font-bold text-foreground">{percent}%</span>
                          </div>
                          <Progress value={percent} className="h-2 rounded-full" />

                          <div className="flex items-center justify-between pt-2">
                            <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> 3D Interactive
                            </span>
                            <Button
                              size="sm"
                              variant="default"
                              className="h-8 text-xs font-semibold bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white rounded-lg gap-1 shadow-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/course/${course.id}`);
                              }}
                            >
                              {isCompleted ? "Review" : "Continue"} <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Filtered empty state */
          <Card className="border border-dashed border-border/80 bg-card/40 backdrop-blur-xl rounded-2xl p-10 text-center">
            <BookOpen className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <h3 className="font-semibold text-base text-foreground mb-1">No matching enrolled courses</h3>
            <p className="text-xs text-muted-foreground mb-4">
              None of your enrolled courses match the selected search or filter criteria.
            </p>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Reset Filters
            </Button>
          </Card>
        )
      ) : (
        /* Zero enrolled courses empty state */
        <Card className="border border-dashed border-border/80 bg-card/40 backdrop-blur-xl rounded-2xl p-10 sm:p-14 text-center max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto mb-4 shadow-sm">
            <BookOpen className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            No Enrolled Courses for {gradeFilter === "class 9" ? "Class 9" : "Class 10"} Yet
          </h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            You haven&apos;t enrolled in any {gradeFilter === "class 9" ? "Class 9" : "Class 10"} courses yet. Browse our interactive 3D science library to enroll and start your virtual laboratory journey!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => navigate("/explore")}
              className="w-full sm:w-auto gap-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-md font-semibold rounded-xl text-sm h-11"
            >
              <Sparkles className="w-4 h-4" /> Explore 3D Library
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/dashboard")}
              className="w-full sm:w-auto rounded-xl text-sm h-11"
            >
              Back to Dashboard
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
