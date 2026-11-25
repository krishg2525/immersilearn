import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import models from "@/data/models";
import { quizzesAPI } from "@/lib/api";
import {
  HelpCircle,
  PlusCircle,
  Calendar,
  Boxes,
  Trash2,
  Copy,
  ExternalLink,
  Check,
  CheckCircle2,
  X,
  FileQuestion,
  Sparkles,
  BookOpen,
  Award,
} from "lucide-react";

export default function TeacherQuizzesPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [selectedModel, setSelectedModel] = useState("human-heart");
  const [passingScore, setPassingScore] = useState(60);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(15);

  const [questions, setQuestions] = useState([
    {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
    },
  ]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const res = await quizzesAPI.getMyQuizzes();
      if (res?.quizzes) {
        setQuizzes(res.quizzes);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load your quizzes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      },
    ]);
  };

  const handleRemoveQuestion = (index) => {
    if (questions.length <= 1) {
      toast.error("A quiz must have at least one question.");
      return;
    }
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    const newOptions = [...updated[qIndex].options];
    newOptions[optIndex] = value;
    updated[qIndex].options = newOptions;
    setQuestions(updated);
  };

  const handleCreateQuiz = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a quiz title");
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question.trim()) {
        toast.error(`Question #${i + 1} is empty`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          toast.error(`Option ${j + 1} in Question #${i + 1} is empty`);
          return;
        }
      }
    }

    try {
      const modelObj = models.find((m) => m.id === selectedModel);
      const payload = {
        title,
        description,
        subject,
        modelId: selectedModel || undefined,
        modelName: modelObj ? modelObj.name : undefined,
        passingScore: Number(passingScore),
        timeLimitMinutes: Number(timeLimitMinutes),
        questions: questions.map((q, idx) => ({
          id: `q-${Date.now()}-${idx + 1}`,
          question: q.question.trim(),
          options: q.options.map((o) => o.trim()),
          correctAnswer: Number(q.correctAnswer),
          explanation: q.explanation?.trim() || "",
        })),
      };

      const res = await quizzesAPI.create(payload);
      toast.success("Custom quiz created and saved to database!");
      setModalOpen(false);
      resetForm();
      if (res?.quiz) {
        setQuizzes([res.quiz, ...quizzes]);
      } else {
        fetchQuizzes();
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.detail || "Failed to create quiz");
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm("Are you sure you want to delete this custom quiz?")) return;
    try {
      await quizzesAPI.delete(quizId);
      setQuizzes(quizzes.filter((q) => q._id !== quizId));
      toast.success("Quiz deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete quiz");
    }
  };

  const handleCopyLink = (quizId) => {
    const url = `${window.location.origin}/quiz/custom/${quizId}`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(url);
      setCopiedId(quizId);
      toast.success("Student Quiz Link copied!");
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSubject("Biology");
    setSelectedModel("human-heart");
    setPassingScore(60);
    setTimeLimitMinutes(15);
    setQuestions([
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      },
    ]);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Quiz Creator Studio</h1>
            <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
              Database Synced
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Build custom multiple-choice spatial science assessments saved directly to the database.
          </p>
        </div>

        <Button
          onClick={() => {
            resetForm();
            setModalOpen(true);
          }}
          className="gap-2 self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> Create New Quiz
        </Button>
      </div>

      {/* Quizzes Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : quizzes.length === 0 ? (
        <Card className="border-border/60">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
              <FileQuestion className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-foreground">No Custom Quizzes Created Yet</h3>
            <p className="text-sm text-muted-foreground max-w-md mt-1 mb-6">
              You haven't authored any quizzes yet. Click below to craft your first custom test linked to 3D anatomical models.
            </p>
            <Button onClick={() => setModalOpen(true)} className="gap-2 cursor-pointer">
              <PlusCircle className="w-4 h-4" /> Create Your First Quiz
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {quizzes.map((quiz) => (
            <Card
              key={quiz._id}
              className="border-border/60 hover:border-border transition-all flex flex-col justify-between"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-semibold">
                      {quiz.subject || "Science"}
                    </Badge>
                    <h3 className="font-bold text-foreground text-base leading-snug">{quiz.title}</h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteQuiz(quiz._id)}
                    className="h-8 w-8 text-muted-foreground hover:text-destructive cursor-pointer"
                    title="Delete Quiz"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {quiz.description && (
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {quiz.description}
                  </p>
                )}

                <div className="space-y-2 text-xs text-muted-foreground pt-1 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-primary" /> Questions:
                    </span>
                    <span className="font-semibold text-foreground">
                      {quiz.questions?.length || 0} Questions
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Boxes className="w-3.5 h-3.5 text-primary" /> 3D Model:
                    </span>
                    <span className="font-semibold text-foreground truncate max-w-[150px]">
                      {quiz.modelName || quiz.modelId || "None"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-primary" /> Passing Score:
                    </span>
                    <span className="font-semibold text-emerald-500">{quiz.passingScore}%</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyLink(quiz._id)}
                    className="flex-1 text-xs gap-1.5 h-9 cursor-pointer"
                  >
                    {copiedId === quiz._id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedId === quiz._id ? "Copied Link" : "Copy Link"}
                  </Button>

                  <Button
                    size="sm"
                    onClick={() => window.open(`/quiz/custom/${quiz._id}`, "_blank")}
                    className="flex-1 text-xs gap-1.5 h-9 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Preview
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Quiz Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border rounded-2xl max-w-3xl w-full p-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    <FileQuestion className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">Create Custom Quiz</h2>
                    <p className="text-xs text-muted-foreground">Persist questions and answer keys into the database</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full w-8 h-8 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <form onSubmit={handleCreateQuiz} className="space-y-6 pt-5">
                {/* Meta details */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Quiz Title *</Label>
                    <Input
                      placeholder="e.g. Heart Anatomy & Circulation Test"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Subject / Department</Label>
                    <Input
                      placeholder="e.g. Biology, Life Processes"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs">Quiz Description (Optional)</Label>
                  <Textarea
                    placeholder="Provide context or instructions for your students..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Associated 3D Model</Label>
                    <select
                      className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                    >
                      <option value="">None (Standard Quiz)</option>
                      {models.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.subject})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Passing Score (%)</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={passingScore}
                      onChange={(e) => setPassingScore(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Time Limit (Minutes)</Label>
                    <Input
                      type="number"
                      min="1"
                      max="180"
                      value={timeLimitMinutes}
                      onChange={(e) => setTimeLimitMinutes(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Questions Builder */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-primary" /> Questions ({questions.length})
                    </h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleAddQuestion}
                      className="text-xs gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Add Question
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {questions.map((q, qIndex) => (
                      <div
                        key={qIndex}
                        className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-3.5 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-primary">Question #{qIndex + 1}</span>
                          {questions.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveQuestion(qIndex)}
                              className="h-6 w-6 text-muted-foreground hover:text-destructive cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </Button>
                          )}
                        </div>

                        <div className="space-y-1">
                          <Label className="text-xs">Question Text *</Label>
                          <Input
                            placeholder={`e.g. Which chamber pumps oxygenated blood into systemic circulation?`}
                            value={q.question}
                            onChange={(e) => handleQuestionChange(qIndex, "question", e.target.value)}
                            required
                          />
                        </div>

                        {/* Options */}
                        <div className="space-y-2">
                          <Label className="text-xs">Options & Correct Answer</Label>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIndex) => (
                              <div
                                key={optIndex}
                                className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                                  q.correctAnswer === optIndex
                                    ? "border-emerald-500/60 bg-emerald-500/10"
                                    : "border-border/60 bg-background"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`correct-${qIndex}`}
                                  checked={q.correctAnswer === optIndex}
                                  onChange={() => handleQuestionChange(qIndex, "correctAnswer", optIndex)}
                                  className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                />
                                <input
                                  type="text"
                                  placeholder={`Option ${optIndex + 1}`}
                                  value={opt}
                                  onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                                  className="w-full bg-transparent text-xs focus:outline-none text-foreground"
                                  required
                                />
                                {q.correctAnswer === optIndex && (
                                  <Badge className="text-[9px] px-1 py-0 bg-emerald-600 text-white shrink-0">
                                    Correct
                                  </Badge>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <Label className="text-xs text-muted-foreground">Answer Rationale / Explanation (Shown after completion)</Label>
                          <Input
                            placeholder="e.g. The Left Ventricle has the thickest muscular wall to pump blood throughout the body."
                            value={q.explanation}
                            onChange={(e) => handleQuestionChange(qIndex, "explanation", e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="gap-2 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white">
                    <CheckCircle2 className="w-4 h-4" /> Save & Publish Quiz
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

