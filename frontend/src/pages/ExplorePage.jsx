import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import courses, { getSubjects, getDifficulties } from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import {
  Search,
  Clock,
  Users,
  Star,
  BookOpen,
  Smartphone,
  Glasses,
  X,
  Compass,
  ArrowRight,
  Sparkles,
  Layers,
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

export default function ExplorePage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, updateProfile } = useAuth();
  const { progress, enrollInCourse, isCourseEnrolled } = useProgress();

  const activeUserGrade = (user?.grade || "Class 10").toLowerCase();
  const [searchQuery, setSearchQuery] = useState("");
  const [subject, setSubject] = useState("all");
  const [board, setBoard] = useState(user?.board ? user.board.toLowerCase() : "all");
  const [grade, setGrade] = useState(activeUserGrade);
  const [difficulty, setDifficulty] = useState("all");
  const [filterAR, setFilterAR] = useState(false);
  const [filterVR, setFilterVR] = useState(false);
  const [scope, setScope] = useState("unenrolled"); // "unenrolled" (all other courses) or "all"

  // Keep grade in sync if user changes grade in profile
  const [lastUserGrade, setLastUserGrade] = useState(user?.grade);
  if (user?.grade && user.grade !== lastUserGrade) {
    setLastUserGrade(user.grade);
    setGrade(user.grade.toLowerCase());
  }

  const handleGradeChange = (newGrade) => {
    setGrade(newGrade);
    if (newGrade !== "all" && user?.role === "student" && updateProfile) {
      const formatted = newGrade.toLowerCase() === "class 9" ? "Class 9" : "Class 10";
      if (user?.grade !== formatted) {
        updateProfile({ grade: formatted });
      }
    }
  };

  // Courses scoped strictly to the selected class (available only)
  const classCourses = useMemo(() => {
    return courses.filter((course) => {
      if (course.isAvailable === false) return false;
      if (grade === "all") return true;
      return course.grade && course.grade.toLowerCase() === grade.toLowerCase();
    });
  }, [grade]);

  const enrolledCount = useMemo(() => {
    return classCourses.filter((c) => progress.enrolledCourses.includes(c.id)).length;
  }, [classCourses, progress.enrolledCourses]);

  const unenrolledCount = Math.max(0, classCourses.length - enrolledCount);

  const filteredCourses = useMemo(() => {
    return classCourses.filter((course) => {
      const isEnrolled = isAuthenticated && isCourseEnrolled(course.id);
      const matchesScope = scope === "all" || !isAuthenticated || !isEnrolled;

      const matchesSearch =
        !searchQuery ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (course.tags && course.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
      const matchesSubject = subject === "all" || course.subject === subject;
      const matchesBoard = board === "all" || (course.board && course.board.toLowerCase() === board.toLowerCase());
      const matchesDifficulty = difficulty === "all" || course.difficulty === difficulty;
      const matchesAR = !filterAR || course.hasAR;
      const matchesVR = !filterVR || course.hasVR;
      return (
        matchesScope &&
        matchesSearch &&
        matchesSubject &&
        matchesBoard &&
        matchesDifficulty &&
        matchesAR &&
        matchesVR
      );
    });
  }, [classCourses, searchQuery, subject, board, difficulty, filterAR, filterVR, scope, isAuthenticated, isCourseEnrolled]);

  const hasActiveFilters =
    subject !== "all" ||
    board !== (user?.board ? user.board.toLowerCase() : "all") ||
    grade !== activeUserGrade ||
    difficulty !== "all" ||
    filterAR ||
    filterVR;

  const clearFilters = () => {
    setSubject("all");
    setBoard(user?.board ? user.board.toLowerCase() : "all");
    setGrade(activeUserGrade);
    setDifficulty("all");
    setFilterAR(false);
    setFilterVR(false);
    setSearchQuery("");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-5">
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Explore 3D Library</h1>
            <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30 font-semibold">
              {grade === "class 9" ? "Class 9" : grade === "class 10" ? "Class 10" : "All Classes"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Discover and enroll in immersive interactive 3D science courses across your {grade === "class 9" ? "Class 9" : "Class 10"} {user?.board || "CBSE"} curriculum.
          </p>
        </div>

        {isAuthenticated && enrolledCount > 0 && (
          <Button
            variant="outline"
            onClick={() => navigate("/dashboard/courses")}
            className="gap-2 self-start sm:self-auto rounded-xl text-xs sm:text-sm font-semibold h-9 shrink-0 border-primary/30 text-primary hover:bg-primary/10"
          >
            <BookOpen className="w-4 h-4" /> Go to My Courses ({enrolledCount}) <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
          </Button>
        )}
      </motion.div>

      {/* Enrolled Courses Quick Banner & View Toggle */}
      {isAuthenticated && enrolledCount > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-card/60 backdrop-blur-xl border border-white/[0.08] shadow-xs">
          <div className="flex items-center gap-2.5 text-xs text-foreground">
            <span className="p-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="w-4 h-4" />
            </span>
            <span>
              {scope === "unenrolled" ? (
                <>
                  Showing <strong>{filteredCourses.length}</strong> available courses to explore. You have{" "}
                  <strong className="text-primary">{enrolledCount} course{enrolledCount > 1 ? "s" : ""}</strong> already enrolled.
                </>
              ) : (
                <>
                  Browsing <strong>{grade === "class 9" ? "Class 9" : grade === "class 10" ? "Class 10" : "All"} Library Courses</strong> ({classCourses.length} total, including your {enrolledCount} enrolled).
                </>
              )}
            </span>
          </div>

          <div className="inline-flex rounded-lg bg-muted/70 p-0.5 border border-border/60 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setScope("unenrolled")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                scope === "unenrolled"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Explore New ({unenrolledCount})
            </button>
            <button
              type="button"
              onClick={() => setScope("all")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                scope === "all"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Library ({classCourses.length})
            </button>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search courses, chapters, anatomy, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {/* Board Selector */}
          <Select value={board} onValueChange={setBoard}>
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Board" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Boards</SelectItem>
              <SelectItem value="cbse">CBSE</SelectItem>
              <SelectItem value="icse">ICSE</SelectItem>
            </SelectContent>
          </Select>

          {/* Grade Selector */}
          <Select value={grade} onValueChange={handleGradeChange}>
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="class 10">Class 10</SelectItem>
              <SelectItem value="class 9">Class 9</SelectItem>
              {user?.role === "teacher" && <SelectItem value="all">All Classes</SelectItem>}
            </SelectContent>
          </Select>

          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              {getSubjects().map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="w-[130px] h-9">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              {getDifficulties().map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant={filterAR ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterAR(!filterAR)}
            className="h-9"
          >
            <Smartphone className="w-3.5 h-3.5 mr-1" /> AR
          </Button>

          <Button
            variant={filterVR ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterVR(!filterVR)}
            className="h-9"
          >
            <Glasses className="w-3.5 h-3.5 mr-1" /> VR
          </Button>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="h-9 text-muted-foreground">
              <X className="w-3.5 h-3.5 mr-1" /> Clear
            </Button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{filteredCourses.length} 3D Courses Available</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course, index) => {
          const isAvailable = course.isAvailable ?? true;
          const enrolled = isAuthenticated && isCourseEnrolled(course.id);
          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Card
                className={`group h-full border transition-all duration-300 rounded-2xl overflow-hidden flex flex-col justify-between ${
                  isAvailable
                    ? "cursor-pointer border-white/[0.08] bg-card/60 backdrop-blur-xl hover:bg-card/90 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                    : "opacity-70 bg-card/30 border-dashed border-border/70 cursor-default"
                }`}
                onClick={() => {
                  if (isAvailable) {
                    navigate(`/course/${course.id}`);
                  }
                }}
              >
                <div>
                  <div className={`h-36 bg-gradient-to-br ${subjectGradients[course.subject] || "from-primary/20 to-primary/5"} flex items-center justify-center relative overflow-hidden ${!isAvailable ? "grayscale-[40%]" : ""}`}>
                    <BookOpen className="w-12 h-12 text-foreground/15 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                      {course.board && (
                        <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 text-[11px] font-bold">
                          {course.board}
                        </Badge>
                      )}
                      <Badge variant="secondary" className={`${subjectColors[course.subject] || ""} text-xs font-semibold shadow-xs`}>
                        {course.subject}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-background/70 backdrop-blur-md border-border/60">
                        {course.grade || course.difficulty}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3 flex gap-1.5 z-10">
                      {isAvailable ? (
                        <>
                          {course.hasAR && (
                            <div className="w-7 h-7 rounded-lg bg-background/80 backdrop-blur-md border border-border/50 flex items-center justify-center shadow-xs" title="AR Available">
                              <Smartphone className="w-3.5 h-3.5 text-primary" />
                            </div>
                          )}
                          {course.hasVR && (
                            <div className="w-7 h-7 rounded-lg bg-background/80 backdrop-blur-md border border-border/50 flex items-center justify-center shadow-xs" title="VR Available">
                              <Glasses className="w-3.5 h-3.5 text-violet-400" />
                            </div>
                          )}
                        </>
                      ) : (
                        <Badge variant="outline" className="text-[10px] font-semibold bg-amber-500/10 text-amber-500 border-amber-500/30">
                          Coming Soon
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-5">
                    <h3 className={`font-bold text-base text-foreground mb-1.5 leading-snug ${isAvailable ? "group-hover:text-primary transition-colors" : ""}`}>
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">{course.description}</p>
                    
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1 font-medium"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                      <span className="flex items-center gap-1 font-medium"><BookOpen className="w-3.5 h-3.5" />{course.totalLessons} Lessons</span>
                    </div>

                    {isAvailable ? (
                      (() => {
                        const courseLessons = getLessonsByCourse(course.id);
                        const total = courseLessons.length || course.totalLessons || 1;
                        const completed = courseLessons.filter((l) => progress.completedLessons.includes(l.id)).length;
                        const percent = Math.round((completed / total) * 100);

                        return enrolled && percent > 0 ? (
                          <div className="space-y-1.5 pt-2 border-t border-border/40">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground font-medium">Syllabus Progress</span>
                              <span className="font-bold text-foreground">{percent}%</span>
                            </div>
                            <Progress value={percent} className="h-1.5 rounded-full" />
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant={enrolled ? "outline" : "default"}
                            className={`w-full h-8 text-xs font-semibold rounded-lg ${!enrolled ? "bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white shadow-xs" : ""}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!enrolled) {
                                enrollInCourse(course.id);
                                toast.success(`Enrolled in ${course.title}!`);
                              }
                              navigate(`/course/${course.id}`);
                            }}
                          >
                            {enrolled ? "Continue Learning" : "Enroll & Launch 3D"}
                          </Button>
                        );
                      })()
                    ) : (
                      <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground italic">3D interactive module in prep</span>
                        <Badge variant="secondary" className="text-[10px] font-medium bg-muted text-muted-foreground">
                          Coming Soon
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        scope === "unenrolled" && unenrolledCount === 0 && isAuthenticated ? (
          <Card className="border border-dashed border-border/80 bg-card/40 backdrop-blur-xl rounded-2xl p-10 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-1.5">You&apos;ve Enrolled in All Available Courses!</h3>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              All 3D interactive science courses in the CBSE library are currently in your active enrolled list. Head over to My Courses to continue your lessons!
            </p>
            <div className="flex items-center justify-center gap-2">
              <Button
                onClick={() => navigate("/dashboard/courses")}
                className="bg-gradient-to-r from-primary to-indigo-600 text-white font-semibold text-xs rounded-xl h-9"
              >
                Go to My Courses
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setScope("all")}
                className="text-xs rounded-xl h-9"
              >
                View All in Library
              </Button>
            </div>
          </Card>
        ) : (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground">No courses match your search criteria.</p>
            <Button variant="link" onClick={clearFilters} className="mt-2 text-primary">Clear filters</Button>
          </div>
        )
      )}
    </div>
  );
}
