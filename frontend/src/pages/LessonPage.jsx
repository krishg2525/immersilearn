import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import InteractiveModelViewer, { ComingSoonCard } from "@/components/viewer/InteractiveModelViewer";
import { getLessonById, getNextLesson, getPreviousLesson } from "@/data/lessons";
import { getCourseById } from "@/data/courses";
import { getModelById } from "@/data/models";
import { getQuizByCourse } from "@/data/quizzes";
import { useProgress } from "@/context/ProgressContext";
import { notesAPI } from "@/lib/api";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Maximize2,
  RotateCw,
  Box,
  Smartphone,
  Glasses,
  HelpCircle,
  CheckCircle2,
  Save,
  Check,
  Bookmark,
  BookOpen,
  Sparkles,
} from "lucide-react";

export default function LessonPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { completeLesson, isLessonCompleted, addLearningTime } = useProgress();
  const [activeTab, setActiveTab] = useState("overview");
  const [activeMode, setActiveMode] = useState("3d");
  const [autoRotate, setAutoRotate] = useState(false);
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem(`immersilearn_notes_${courseId}_${lessonId}`) || "";
  });
  const [isBookmarked, setIsBookmarked] = useState(false);
  const viewerContainerRef = useRef(null);

  const course = getCourseById(courseId);
  const lesson = getLessonById(courseId, lessonId);
  const model = lesson?.modelId ? getModelById(lesson.modelId) : null;
  const nextLesson = getNextLesson(courseId, lessonId);
  const prevLesson = getPreviousLesson(courseId, lessonId);
  const isCompleted = isLessonCompleted(lessonId);

  const [resetKey, setResetKey] = useState(0);

  // Sync notes when navigating between lessons and hydrate from backend
  const [prevLessonId, setPrevLessonId] = useState(lessonId);
  if (prevLessonId !== lessonId) {
    setPrevLessonId(lessonId);
    setNotes(localStorage.getItem(`immersilearn_notes_${courseId}_${lessonId}`) || "");
    setIsBookmarked(false);
  }

  // Active study time tracking (adds 1 minute every 60 seconds on page)
  useEffect(() => {
    const timer = setInterval(() => {
      addLearningTime(1);
    }, 60000);
    return () => clearInterval(timer);
  }, [addLearningTime]);

  useEffect(() => {
    let active = true;
    notesAPI
      .get(lessonId)
      .then((res) => {
        if (active && res?.note) {
          if (res.note.text !== undefined && res.note.text) {
            setNotes(res.note.text);
            localStorage.setItem(`immersilearn_notes_${courseId}_${lessonId}`, res.note.text);
          }
          if (res.note.bookmarked !== undefined) {
            setIsBookmarked(res.note.bookmarked);
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [lessonId, courseId]);

  const handleToggleBookmark = async () => {
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    try {
      await notesAPI.save(lessonId, { text: notes, courseId, bookmarked: nextState });
      toast.success(nextState ? "Lesson bookmarked!" : "Bookmark removed");
    } catch {
      toast.info(nextState ? "Bookmarked locally" : "Bookmark removed");
    }
  };

  const courseQuiz = getQuizByCourse(courseId);
  const targetQuizId = lesson?.quizId || courseQuiz?.id || `${courseId}-quiz`;

  // Automatically redirect if this lesson entry is a quiz
  useEffect(() => {
    if (lesson?.type === "quiz") {
      const qid = lesson.quizId || targetQuizId;
      navigate(`/quiz/${courseId}/${qid}`, { replace: true });
    }
  }, [lesson, courseId, targetQuizId, navigate]);

  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">Lesson not found.</p>
          <Button variant="link" onClick={() => navigate(-1)}>Go back</Button>
        </div>
      </div>
    );
  }

  const handleModeChange = (mode) => {
    setActiveMode(mode);
    if (mode === "ar") navigate(`/ar/${courseId}/${lessonId}`);
    else if (mode === "vr") navigate(`/vr/${courseId}/${lessonId}`);
    else if (mode === "quiz") {
      if (targetQuizId) {
        navigate(`/quiz/${courseId}/${targetQuizId}`);
      } else {
        toast.info("No quiz assessment available for this topic yet.");
      }
    }
  };

  const handleNavigateNext = () => {
    if (!nextLesson) return;
    if (nextLesson.type === "quiz") {
      const qid = nextLesson.quizId || targetQuizId;
      navigate(`/quiz/${courseId}/${qid}`);
    } else {
      navigate(`/lesson/${courseId}/${nextLesson.id}`);
    }
  };

  const handleNavigatePrev = () => {
    if (!prevLesson) return;
    if (prevLesson.type === "quiz") {
      const qid = prevLesson.quizId || targetQuizId;
      navigate(`/quiz/${courseId}/${qid}`);
    } else {
      navigate(`/lesson/${courseId}/${prevLesson.id}`);
    }
  };

  const handleSaveNotes = () => {
    localStorage.setItem(`immersilearn_notes_${courseId}_${lessonId}`, notes);
    notesAPI.save(lessonId, { text: notes, courseId }).catch(() => {});
    toast.success("Notes saved successfully!");
  };

  const handleMarkComplete = () => {
    completeLesson(lessonId, courseId);
    toast.success("Lesson marked as complete!");
  };

  const handleToggleFullscreen = () => {
    if (!viewerContainerRef.current) return;
    if (!document.fullscreenElement) {
      viewerContainerRef.current.requestFullscreen().catch(() => {
        toast.info("Fullscreen mode triggered");
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleResetView = () => {
    setResetKey((k) => k + 1);
    toast.info("Viewer camera reset to default view");
  };

  const handleToggleAutoRotate = () => {
    setAutoRotate(!autoRotate);
    toast.info(!autoRotate ? "Auto-rotation enabled" : "Auto-rotation paused");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Breadcrumbs */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/explore" />}>Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to={`/course/${courseId}`} />}>{course?.title || "Course"}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{lesson.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(`/course/${courseId}`)}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Course
        </Button>
        <div className="flex items-center gap-2">
          {prevLesson && (
            <Button variant="outline" size="sm" onClick={handleNavigatePrev}>
              <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Previous
            </Button>
          )}
          {nextLesson && (
            <Button
              size="sm"
              onClick={handleNavigateNext}
              className={nextLesson.type === "quiz" || nextLesson.quizId ? "bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white font-semibold" : ""}
            >
              {nextLesson.type === "quiz" || nextLesson.quizId ? "Take Quiz" : "Next"} <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          )}
        </div>
      </div>

      <motion.div
        className="grid lg:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* 3D Viewer Area */}
        <div className="lg:col-span-2 space-y-4">
          <div
            ref={viewerContainerRef}
            className="relative rounded-2xl overflow-hidden bg-[#090d16] border border-border/50 h-[480px] sm:h-[540px] lg:h-[580px] w-full shadow-lg"
          >
            {model ? (
              <InteractiveModelViewer
                modelPath={model.modelPath}
                modelName={model.name}
                available={model.available}
                autoRotate={autoRotate}
                resetKey={resetKey}
                annotations={model.annotations || []}
                viewerConfig={model.viewerConfig}
                arPageUrl={`/ar/${courseId}/${lessonId}`}
              />
            ) : (
              <ComingSoonCard />
            )}
          </div>

          {/* Viewer Controls */}
          <div className="flex items-center justify-between bg-card p-2 rounded-xl border border-border/50">
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="ghost" size="sm" onClick={handleResetView} className="gap-1.5 text-xs">
                      <RotateCcw className="w-3.5 h-3.5" /> Reset View
                    </Button>
                  }
                />
                <TooltipContent>Reset camera to default view</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant={autoRotate ? "secondary" : "ghost"}
                      size="sm"
                      onClick={handleToggleAutoRotate}
                      className="gap-1.5 text-xs"
                    >
                      <RotateCw className="w-3.5 h-3.5" /> Auto-Rotate
                    </Button>
                  }
                />
                <TooltipContent>Toggle auto-rotation</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="ghost" size="sm" onClick={handleToggleFullscreen} className="gap-1.5 text-xs">
                      <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
                    </Button>
                  }
                />
                <TooltipContent>Toggle fullscreen viewer</TooltipContent>
              </Tooltip>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={isBookmarked ? "secondary" : "ghost"}
                size="sm"
                onClick={handleToggleBookmark}
                className="gap-1.5 text-xs"
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-primary text-primary" : ""}`} />
                {isBookmarked ? "Bookmarked" : "Bookmark"}
              </Button>

              <Button
                size="sm"
                variant={isCompleted ? "outline" : "default"}
                onClick={handleMarkComplete}
                className="gap-1.5 text-xs"
              >
                {isCompleted ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Completed
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Completed
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Mode Selector */}
          <Tabs value={activeMode} onValueChange={handleModeChange} className="w-full">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="3d" className="gap-1.5">
                <Box className="w-3.5 h-3.5" /> 3D
              </TabsTrigger>
              <TabsTrigger value="ar" className="gap-1.5">
                <Smartphone className="w-3.5 h-3.5" /> AR
              </TabsTrigger>
              <TabsTrigger value="vr" className="gap-1.5">
                <Glasses className="w-3.5 h-3.5" /> VR
              </TabsTrigger>
              <TabsTrigger value="quiz" className="gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" /> Quiz
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Side Panel */}
        <div className="lg:col-span-1">
          <Card className="border-border/50 sticky top-20">
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full rounded-none border-b bg-transparent h-auto p-0">
                  <TabsTrigger
                    value="overview"
                    className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 text-xs"
                  >
                    Overview
                  </TabsTrigger>
                  {lesson.theory && (
                    <TabsTrigger
                      value="theory"
                      className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 text-xs font-semibold text-primary"
                    >
                      Theory & Notes
                    </TabsTrigger>
                  )}
                  <TabsTrigger
                    value="notes"
                    className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 text-xs"
                  >
                    Notes
                  </TabsTrigger>
                  <TabsTrigger
                    value="objectives"
                    className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 text-xs"
                  >
                    Objectives
                  </TabsTrigger>
                </TabsList>

                <ScrollArea className="h-[420px]">
                  <TabsContent value="overview" className="p-4 mt-0 space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">{lesson.duration}</Badge>
                      {lesson.type === "3d-lesson" && (
                        <Badge variant="outline" className="text-xs gap-1">
                          <Box className="w-3 h-3" /> 3D Lesson
                        </Badge>
                      )}
                      {isCompleted && (
                        <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200 text-xs gap-1">
                          <Check className="w-3 h-3" /> Completed
                        </Badge>
                      )}
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold mb-2">{lesson.title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {lesson.description}
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-sm font-semibold mb-2.5 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-primary" /> Key Concepts & Takeaways
                      </h3>
                      <ul className="space-y-2">
                        {lesson.keyPoints?.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground bg-accent/40 p-2.5 rounded-lg border border-border/40">
                            <span className="font-semibold text-primary text-xs mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {model?.annotations && model.annotations.length > 0 && (
                      <div className="pt-2">
                        <Separator className="mb-4" />
                        <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
                          <Box className="w-4 h-4 text-primary" /> Anatomical Landmarks in 3D
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2.5">
                          Interact with the model in 3D or click pin markers to explore anatomical structures:
                        </p>
                        <div className="space-y-2">
                          {model.annotations.map((ann, idx) => (
                            <div key={idx} className="p-2.5 rounded-lg border border-border/50 bg-card text-xs space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-primary/20 text-primary font-bold text-[10px]">
                                  {idx + 1}
                                </span>
                                <span className="font-semibold text-foreground">{ann.title || ann.label}</span>
                              </div>
                              <p className="text-muted-foreground pl-5.5">{ann.description || ann.title}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  {/* Comprehensive Curriculum Theory Tab */}
                  {lesson.theory && (
                    <TabsContent value="theory" className="p-4 mt-0 space-y-4">
                      {/* Summary */}
                      <div className="bg-primary/5 p-3 rounded-lg border border-primary/20 text-xs text-foreground leading-relaxed">
                        <span className="font-semibold text-primary block mb-1">Conceptual Summary:</span>
                        {lesson.theory.summary}
                      </div>

                      {/* Sections */}
                      {lesson.theory.sections?.map((sec) => (
                        <div key={sec.id} className="space-y-1.5 pt-1">
                          <h4 className="font-semibold text-sm text-foreground">{sec.title}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{sec.content}</p>
                          {sec.callout && (
                            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium my-2">
                              {sec.callout}
                            </div>
                          )}
                          {sec.keyPoints && (
                            <ul className="space-y-1 pl-1 pt-1">
                              {sec.keyPoints.map((kp, kIdx) => (
                                <li key={kIdx} className="text-xs text-muted-foreground flex items-start gap-1.5">
                                  <span className="text-primary font-bold">•</span>
                                  <span>{kp}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}

                      {/* Key Terms */}
                      {lesson.theory.keyTerms && lesson.theory.keyTerms.length > 0 && (
                        <div className="pt-2">
                          <Separator className="mb-3" />
                          <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-primary" /> Key Technical Terms
                          </h4>
                          <div className="space-y-2">
                            {lesson.theory.keyTerms.map((kt, tIdx) => (
                              <div key={tIdx} className="p-2.5 rounded-lg bg-muted/40 border border-border/40 text-xs">
                                <span className="font-semibold text-primary">{kt.term}: </span>
                                <span className="text-muted-foreground">{kt.definition}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Revision Notes */}
                      {lesson.theory.revisionNotes && lesson.theory.revisionNotes.length > 0 && (
                        <div className="pt-2">
                          <Separator className="mb-3" />
                          <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> High-Yield Revision Points
                          </h4>
                          <ul className="space-y-1.5">
                            {lesson.theory.revisionNotes.map((rn, rIdx) => (
                              <li key={rIdx} className="p-2.5 rounded-lg bg-card border border-border/50 text-xs text-muted-foreground flex items-start gap-2">
                                <span className="text-primary font-bold">✓</span>
                                <span>{rn}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </TabsContent>
                  )}

                  <TabsContent value="notes" className="p-4 mt-0">
                    <p className="text-sm text-muted-foreground mb-3">
                      Take notes while studying. Your notes are saved locally for this lesson.
                    </p>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3 rounded-lg border border-border bg-background text-sm min-h-[220px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Write your study notes here..."
                    />
                    <div className="mt-3 flex justify-end">
                      <Button size="sm" onClick={handleSaveNotes} className="gap-1.5">
                        <Save className="w-3.5 h-3.5" /> Save Notes
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="objectives" className="p-4 mt-0">
                    <h3 className="text-sm font-semibold mb-3">Learning Objectives</h3>
                    <ul className="space-y-2.5">
                      {lesson.objectives?.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                </ScrollArea>
              </Tabs>
            </CardContent>
          </Card>

          {/* Next Lesson Card */}
          {nextLesson && (
            <Card className="mt-4 border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs text-muted-foreground font-medium">Next Lesson</p>
                  {nextLesson.type === "quiz" && (
                    <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/30 text-[10px] font-semibold gap-1">
                      <HelpCircle className="w-3 h-3" /> Chapter Board Exam
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-semibold mb-3 leading-snug">{nextLesson.title}</p>
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white font-semibold rounded-lg"
                  onClick={handleNavigateNext}
                >
                  {nextLesson.type === "quiz" ? "Start Final Board Exam" : "Continue to Next Lesson"} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </motion.div>
    </div>
  );
}
