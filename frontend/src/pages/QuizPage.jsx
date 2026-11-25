import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getQuizById as getStaticQuizById } from "@/data/quizzes";
import { getCourseById } from "@/data/courses";
import { useProgress } from "@/context/ProgressContext";
import { quizzesAPI } from "@/lib/api";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  BookOpen,
  Sparkles,
} from "lucide-react";

export default function QuizPage() {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();
  const { saveQuizScore } = useProgress();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDynamic, setIsDynamic] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverResult, setServerResult] = useState(null);

  const course = courseId && courseId !== "custom" ? getCourseById(courseId) : null;

  useEffect(() => {
    let active = true;
    // 1. Try static local quiz first
    const staticQuiz = getStaticQuizById(quizId);
    if (staticQuiz) {
      setQuiz(staticQuiz);
      setIsDynamic(false);
      setLoading(false);
      return;
    }

    // 2. Fetch from database via quizzesAPI
    setLoading(true);
    quizzesAPI
      .getById(quizId)
      .then((res) => {
        if (active && res?.quiz) {
          setQuiz(res.quiz);
          setIsDynamic(true);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch quiz from DB:", err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quizId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-3">
          <p className="text-muted-foreground text-sm">Quiz not found or has been removed.</p>
          <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
            Go back
          </Button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progressPercent = ((currentQuestion + 1) / totalQuestions) * 100;
  const selectedAnswer = answers[question.id];

  const handleAnswer = (value) => {
    setAnswers((prev) => ({ ...prev, [question.id]: parseInt(value) }));
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (isDynamic) {
      try {
        const payload = {
          answers: Object.entries(answers).map(([qId, opt]) => ({
            questionId: qId,
            selectedOption: opt,
          })),
          durationSeconds: 60,
        };
        const res = await quizzesAPI.submit(quiz._id, payload);
        setServerResult(res);
        saveQuizScore(quiz._id, res.score, res.total);
        setSubmitted(true);
        toast.success("Quiz submitted and evaluated by server!");
      } catch (err) {
        console.error(err);
        toast.error("Failed to submit quiz to server");
      }
    } else {
      const correctCount = quiz.questions.reduce((count, q) => {
        return count + (answers[q.id] === q.correctAnswer ? 1 : 0);
      }, 0);
      saveQuizScore(quizId, correctCount, totalQuestions);
      setSubmitted(true);
      toast.success("Quiz completed! View your results below.");
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setSubmitted(false);
    setServerResult(null);
    toast.info("Quiz reset. Good luck!");
  };

  const allAnswered = Object.keys(answers).length === totalQuestions;

  // Results Screen
  if (submitted) {
    const correctCount = serverResult
      ? serverResult.score
      : quiz.questions.reduce((count, q) => {
          return count + (answers[q.id] === q.correctAnswer ? 1 : 0);
        }, 0);

    const percentage = serverResult
      ? serverResult.percentage
      : Math.round((correctCount / totalQuestions) * 100);

    const passed = serverResult ? serverResult.passed : percentage >= (quiz.passingScore || 60);

    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to="/explore" />}>Courses</BreadcrumbLink>
            </BreadcrumbItem>
            {course && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link to={`/course/${courseId}`} />}>{course.title}</BreadcrumbLink>
                </BreadcrumbItem>
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{quiz.title} Results</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Card className="border-border/50">
            <CardContent className="p-6 sm:p-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <div
                  className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${
                    passed ? "bg-emerald-500/10" : "bg-amber-500/10"
                  }`}
                >
                  <Trophy className={`w-10 h-10 ${passed ? "text-emerald-500" : "text-amber-500"}`} />
                </div>
              </motion.div>

              <h2 className="text-2xl font-bold mb-2">
                {passed ? "Great Job!" : "Keep Learning!"}
              </h2>
              <p className="text-muted-foreground mb-6">
                {passed
                  ? "You've demonstrated a strong understanding of this topic."
                  : "Review the material and try again to improve your score."}
              </p>

              <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto mb-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{percentage}%</p>
                  <p className="text-xs text-muted-foreground mt-1">Score</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-500">{correctCount}</p>
                  <p className="text-xs text-muted-foreground mt-1">Correct</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-destructive">{totalQuestions - correctCount}</p>
                  <p className="text-xs text-muted-foreground mt-1">Incorrect</p>
                </div>
              </div>

              {/* Answer Review */}
              <div className="text-left space-y-3 mb-8">
                <h3 className="text-sm font-semibold">Answer Breakdown:</h3>
                {quiz.questions.map((q, idx) => {
                  const serverAns = serverResult?.answers?.find((a) => String(a.questionId) === String(q.id));
                  const isCorrect = serverAns ? serverAns.isCorrect : answers[q.id] === q.correctAnswer;
                  const correctIdx = serverAns ? serverAns.correctAnswer : q.correctAnswer;
                  const explanationText = serverAns?.explanation || q.explanation;

                  return (
                    <div
                      key={q.id || idx}
                      className={`p-3.5 rounded-xl border text-sm ${
                        isCorrect
                          ? "bg-emerald-500/5 border-emerald-500/20"
                          : "bg-destructive/5 border-destructive/20"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                        )}
                        <div className="space-y-1 w-full">
                          <p className="font-medium text-foreground">{q.question}</p>
                          <p className="text-xs text-muted-foreground">
                            Your answer:{" "}
                            <span className={isCorrect ? "text-emerald-500 font-medium" : "text-destructive font-medium"}>
                              {answers[q.id] !== undefined ? q.options[answers[q.id]] : "No answer"}
                            </span>
                          </p>
                          {!isCorrect && correctIdx !== undefined && (
                            <p className="text-xs text-emerald-500">
                              Correct answer: <span className="font-medium">{q.options[correctIdx]}</span>
                            </p>
                          )}
                          {explanationText && (
                            <p className="text-xs text-muted-foreground bg-muted/40 p-2 rounded-lg mt-1 border border-border/40">
                              💡 <strong>Explanation:</strong> {explanationText}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3 justify-center">
                <Button variant="outline" onClick={handleRetry} className="gap-1.5 cursor-pointer">
                  <RotateCcw className="w-4 h-4" /> Try Again
                </Button>
                {courseId && courseId !== "custom" && (
                  <Button onClick={() => navigate(`/course/${courseId}`)} className="gap-1.5 cursor-pointer">
                    <BookOpen className="w-4 h-4" /> Back to Course
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/explore" />}>Courses</BreadcrumbLink>
          </BreadcrumbItem>
          {course && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link to={`/course/${courseId}`} />}>{course.title}</BreadcrumbLink>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{quiz.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{quiz.title}</h1>
            {isDynamic && (
              <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                Teacher Custom Test
              </Badge>
            )}
          </div>
          {quiz.description && <p className="text-sm text-muted-foreground mt-0.5">{quiz.description}</p>}
        </div>
        <Badge variant="outline" className="text-xs px-2.5 py-1">
          Passing: {quiz.passingScore || 60}%
        </Badge>
      </div>

      {/* Progress */}
      <div className="space-y-1 mb-6">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>
            Question {currentQuestion + 1} of {totalQuestions}
          </span>
          <span>{Math.round(progressPercent)}% completed</span>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-border/50 mb-6">
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-primary block mb-2">
                    Question {currentQuestion + 1}
                  </span>
                  <h2 className="text-lg font-semibold text-foreground">{question.question}</h2>
                </div>

                <RadioGroup
                  value={selectedAnswer !== undefined ? selectedAnswer.toString() : ""}
                  onValueChange={handleAnswer}
                  className="space-y-3"
                >
                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    return (
                      <div
                        key={index}
                        onClick={() => handleAnswer(index.toString())}
                        className={`flex items-center p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "border-primary bg-primary/10 ring-1 ring-primary"
                            : "border-border/60 hover:bg-muted/40 hover:border-border"
                        }`}
                      >
                        <RadioGroupItem value={index.toString()} id={`opt-${index}`} className="mr-3" />
                        <Label htmlFor={`opt-${index}`} className="text-sm cursor-pointer flex-1 text-foreground">
                          {option}
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrev}
          disabled={currentQuestion === 0}
          className="gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </Button>

        <div className="flex items-center gap-2">
          {currentQuestion < totalQuestions - 1 ? (
            <Button
              size="sm"
              onClick={handleNext}
              disabled={selectedAnswer === undefined}
              className="gap-1.5 cursor-pointer"
            >
              Next <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="gap-1.5 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
            >
              <CheckCircle2 className="w-4 h-4" /> Submit Quiz
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
