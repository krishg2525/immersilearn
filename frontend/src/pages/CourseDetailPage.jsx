import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getCourseById } from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import {
  Clock,
  Users,
  Star,
  BookOpen,
  Box,
  Play,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowLeft,
  Smartphone,
  Glasses,
  User,
  BarChart3,
} from "lucide-react";

const statusConfig = {
  completed: { label: "Completed", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  "in-progress": { label: "In Progress", icon: Play, color: "text-primary", bg: "bg-primary/10" },
  locked: { label: "Locked", icon: Lock, color: "text-muted-foreground", bg: "bg-muted" },
  "not-started": { label: "Not Started", icon: BookOpen, color: "text-muted-foreground", bg: "bg-muted" },
  "coming-soon": { label: "Coming Soon", icon: Sparkles, color: "text-amber-500", bg: "bg-amber-500/10" },
};

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { enrollInCourse, isCourseEnrolled, isLessonCompleted } = useProgress();
  const course = getCourseById(courseId);
  const lessons = getLessonsByCourse(courseId);
  const enrolled = isAuthenticated && isCourseEnrolled(courseId);

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Course not found.</p>
          <Button variant="link" onClick={() => navigate("/explore")}>Browse courses</Button>
        </div>
      </div>
    );
  }

  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;
  const progressPercent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  const handleStartLesson = (lesson) => {
    if (!enrolled && !isLessonCompleted(lesson.id)) {
      toast.error("Please enroll in the course to access lessons");
      return;
    }
    if (lesson.type === "quiz") {
      navigate(`/quiz/${lesson.courseId}/${lesson.quizId}`);
    } else {
      navigate(`/lesson/${lesson.courseId}/${lesson.id}`);
    }
  };

  const handleEnroll = () => {
    enrollInCourse(course.id);
    toast.success(`Successfully enrolled in ${course.title}!`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/explore" />}>Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Back */}
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {/* Course Header */}
        <Card className="mb-6 border-border/50 overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {course.board && (
                <Badge variant="secondary" className="font-bold bg-primary/20 text-primary border-primary/30">
                  {course.board}
                </Badge>
              )}
              <Badge variant="secondary">{course.subject}</Badge>
              <Badge variant="outline">{course.difficulty}</Badge>
              <Badge variant="outline">{course.grade}</Badge>
              {course.hasAR && (
                <Badge variant="outline" className="gap-1">
                  <Smartphone className="w-3 h-3" /> AR
                </Badge>
              )}
              {course.hasVR && (
                <Badge variant="outline" className="gap-1">
                  <Glasses className="w-3 h-3" /> VR
                </Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{course.title}</h1>
            <p className="text-muted-foreground mb-6 max-w-2xl">{course.description}</p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{course.instructor}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{course.duration}</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" />{course.totalLessons} lessons</span>
            </div>

            {course.isAvailable === false ? (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                This 3D interactive science module is currently in preparation. Check back soon!
              </div>
            ) : enrolled ? (
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Course Progress</span>
                  <span className="font-medium">{progressPercent}%</span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
            ) : (
              <Button size="lg" onClick={handleEnroll} className="rounded-xl">
                Enroll in Course
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Objectives */}
        {course.objectives?.length > 0 && (
          <Card className="mb-6 border-border/50">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Learning Objectives
              </h2>
              <ul className="grid sm:grid-cols-2 gap-2">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {obj}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Lessons */}
        <h2 className="text-lg font-semibold mb-3">Course Content</h2>
        <Accordion type="single" collapsible className="space-y-2">
          {lessons.map((lesson) => {
            const isCompleted = isLessonCompleted(lesson.id);
            const statusKey = isCompleted ? "completed" : enrolled ? "not-started" : "locked";
            const status = statusConfig[statusKey] || statusConfig["not-started"];
            const StatusIcon = status.icon;
            const isClickable = enrolled || isCompleted;

            return (
              <AccordionItem
                key={lesson.id}
                value={lesson.id}
                className="border border-border/50 rounded-xl overflow-hidden px-0"
              >
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
                  <div className="flex items-center gap-3 text-left w-full mr-4">
                    <div className={`w-8 h-8 rounded-lg ${status.bg} flex items-center justify-center shrink-0`}>
                      <StatusIcon className={`w-4 h-4 ${status.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">{lesson.title}</span>
                        {lesson.type === "3d-lesson" && (
                          <Box className="w-3.5 h-3.5 text-primary shrink-0" />
                        )}
                        {lesson.type === "quiz" && (
                          <Badge variant="outline" className="text-[10px] h-5 shrink-0">Quiz</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                        {lesson.chapterName && (
                          <>
                            <span className="font-medium text-primary/80 truncate max-w-[180px]">{lesson.chapterName}</span>
                            <span>•</span>
                          </>
                        )}
                        <span>{lesson.duration}</span>
                        <span>•</span>
                        <span className={status.color}>{status.label}</span>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <Separator className="mb-3" />
                  <p className="text-sm text-muted-foreground mb-3">{lesson.description}</p>
                  {lesson.objectives?.length > 0 && (
                    <ul className="space-y-1 mb-3">
                      {lesson.objectives.map((obj, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                          {obj}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button
                    size="sm"
                    disabled={!isClickable}
                    onClick={() => handleStartLesson(lesson)}
                    variant={isCompleted ? "outline" : "default"}
                  >
                    {isCompleted ? "Review Lesson" : enrolled ? "Start Lesson" : "Enroll to Access"}
                  </Button>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </motion.div>
    </div>
  );
}
