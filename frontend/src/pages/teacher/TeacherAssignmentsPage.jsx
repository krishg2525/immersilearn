import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { TEACHER_ASSIGNMENTS } from "@/data/teacherData";
import models from "@/data/models";
import { teacherAPI } from "@/lib/api";
import {
  FileCheck,
  PlusCircle,
  Calendar,
  Users,
  Boxes,
  Download,
  X,
  Trash2,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";

export default function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState(TEACHER_ASSIGNMENTS);
  const [modalOpen, setModalOpen] = useState(false);

  // New assignment form state
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [targetBatch, setTargetBatch] = useState("Class 10-A (Science)");
  const [selectedModel, setSelectedModel] = useState("human-heart");
  const [dueDate, setDueDate] = useState("2026-10-30");
  const [instructions, setInstructions] = useState(
    "Inspect the 3D model, identify all marked anatomical parts, and complete the spatial questions."
  );

  // Custom Questions State
  const [customQuestions, setCustomQuestions] = useState([]);

  useEffect(() => {
    teacherAPI
      .getAssignments()
      .then((res) => {
        if (res?.assignments && res.assignments.length > 0) {
          setAssignments(res.assignments);
        }
      })
      .catch(() => {});
  }, []);

  const handleAddQuestion = () => {
    setCustomQuestions([
      ...customQuestions,
      {
        id: `q-${Date.now()}-${customQuestions.length + 1}`,
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      },
    ]);
  };

  const handleRemoveQuestion = (idx) => {
    setCustomQuestions(customQuestions.filter((_, i) => i !== idx));
  };

  const handleQuestionChange = (idx, field, val) => {
    const updated = [...customQuestions];
    updated[idx][field] = val;
    setCustomQuestions(updated);
  };

  const handleOptionChange = (qIdx, optIdx, val) => {
    const updated = [...customQuestions];
    const opts = [...updated[qIdx].options];
    opts[optIdx] = val;
    updated[qIdx].options = opts;
    setCustomQuestions(updated);
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter an assignment title");
      return;
    }

    // Validate any custom questions if added
    for (let i = 0; i < customQuestions.length; i++) {
      const q = customQuestions[i];
      if (!q.question.trim()) {
        toast.error(`Question #${i + 1} text is empty`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          toast.error(`Option ${j + 1} in Question #${i + 1} is empty`);
          return;
        }
      }
    }

    const payload = {
      title,
      subject,
      modelId: selectedModel,
      modelName: models.find((m) => m.id === selectedModel)?.name || "3D Model",
      dueDate,
      instructions,
      status: "active",
      customQuestions: customQuestions.map((q) => ({
        id: q.id,
        question: q.question.trim(),
        options: q.options.map((o) => o.trim()),
        correctAnswer: Number(q.correctAnswer),
        explanation: q.explanation?.trim() || "",
      })),
    };

    try {
      const res = await teacherAPI.createAssignment(payload);
      const created = res?.assignment || {
        id: `asg-${Date.now()}`,
        ...payload,
        dueDate: payload.dueDate,
        totalAssigned: 0,
        submittedCount: 0,
        gradedCount: 0,
      };
      setAssignments([created, ...assignments]);
      toast.success(`Assignment "${title}" created and saved!`);
      setModalOpen(false);
      resetForm();
    } catch {
      // Offline fallback
      const newAsg = {
        id: `asg-${Date.now()}`,
        ...payload,
        batch: targetBatch,
        totalAssigned: 48,
        submittedCount: 0,
        gradedCount: 0,
      };
      setAssignments([newAsg, ...assignments]);
      toast.success(`Assignment "${title}" created locally!`);
      setModalOpen(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setTitle("");
    setInstructions("Inspect the 3D model, identify all marked anatomical parts, and complete the spatial questions.");
    setCustomQuestions([]);
  };

  const handleDeleteAssignment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?")) return;
    try {
      await teacherAPI.deleteAssignment(id);
      setAssignments(assignments.filter((a) => a.id !== id && a._id !== id));
      toast.success("Assignment deleted");
    } catch {
      setAssignments(assignments.filter((a) => a.id !== id && a._id !== id));
      toast.success("Assignment removed");
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">3D Assignments Hub</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Assign interactive 3D simulations, custom quiz questions, and monitor real-time student completion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              resetForm();
              setModalOpen(true);
            }}
            className="gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> Create New Assignment
          </Button>
        </div>
      </div>

      {/* Assignment Metrics Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-border/60">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">
              Active Tasks
            </span>
            <span className="text-2xl font-extrabold text-foreground">
              {assignments.filter((a) => a.status === "active").length}
            </span>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">
              Total Assigned
            </span>
            <span className="text-2xl font-extrabold text-foreground">
              {assignments.reduce((sum, a) => sum + (a.totalAssigned || a.submissions?.length || 0), 0)}
            </span>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">
              Submissions
            </span>
            <span className="text-2xl font-extrabold text-emerald-500">
              {assignments.reduce((sum, a) => sum + (a.submittedCount || 0), 0)}
            </span>
          </CardContent>
        </Card>
        <Card className="border-border/60">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">
              Completed & Graded
            </span>
            <span className="text-2xl font-extrabold text-primary">
              {assignments.filter((a) => a.status === "completed").length}
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.map((assignment) => {
          const total = assignment.totalAssigned || assignment.submissions?.length || 1;
          const submitted = assignment.submittedCount || 0;
          const progressPercent = Math.round((submitted / (total || 1)) * 100);

          return (
            <Card
              key={assignment._id || assignment.id}
              className="border-border/60 hover:border-border transition-all"
            >
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant={assignment.status === "active" ? "default" : "secondary"}
                        className="text-[10px] uppercase tracking-wider font-semibold"
                      >
                        {assignment.status}
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">
                        {assignment.subject || "Biology"}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="w-3 h-3" /> {assignment.batch || "Class 10-A"}
                      </span>
                      {assignment.customQuestions && assignment.customQuestions.length > 0 && (
                        <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                          {assignment.customQuestions.length} Custom Questions
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-foreground">{assignment.title}</h3>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {assignment.instructions}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1 flex-wrap">
                      <span className="flex items-center gap-1.5 font-medium text-foreground">
                        <Boxes className="w-3.5 h-3.5 text-primary" /> {assignment.modelName || "3D Heart Anatomy"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> Due{" "}
                        {new Date(assignment.dueDate).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="lg:w-64 space-y-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-border/50">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground font-medium">Submission Rate</span>
                      <span className="font-bold text-foreground">
                        {submitted}/{total} ({progressPercent}%)
                      </span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteAssignment(assignment._id || assignment.id)}
                        className="h-8 text-xs text-destructive hover:bg-destructive/10 border-destructive/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => toast.info(`Viewing submissions for "${assignment.title}"`)}
                        className="h-8 text-xs flex-1 cursor-pointer"
                      >
                        Review Submissions
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Create Assignment Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border/70 rounded-2xl shadow-2xl max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-5 border-b border-border/50 flex items-center justify-between sticky top-0 bg-card z-10">
                <div>
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-primary" /> Create New 3D Assignment
                  </h3>
                  <p className="text-xs text-muted-foreground">Assign spatial tasks and custom questions to your students</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                  className="h-8 w-8 p-0 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <form onSubmit={handleCreateAssignment} className="p-5 space-y-5 text-xs">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Assignment Title *</Label>
                  <Input
                    type="text"
                    placeholder="e.g. 3D Cardiac Chamber Identification & Blood Flow Quiz"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Target Batch</Label>
                    <Input
                      type="text"
                      value={targetBatch}
                      onChange={(e) => setTargetBatch(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Due Date</Label>
                    <Input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Required 3D Interactive Model</Label>
                  <div className="grid grid-cols-2 gap-2 max-h-44 overflow-y-auto p-1 border rounded-lg border-border/50">
                    {models.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedModel(m.id)}
                        className={`p-2 rounded-lg border text-left flex items-center gap-2 transition-all cursor-pointer ${
                          selectedModel === m.id
                            ? "bg-primary/10 border-primary text-foreground font-semibold"
                            : "bg-muted/40 hover:bg-muted border-border/60 text-muted-foreground"
                        }`}
                      >
                        <Boxes className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs truncate">{m.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Instructions for Students</Label>
                  <textarea
                    rows={2}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-muted/40 border border-border/60 focus:outline-none focus:ring-1 focus:ring-primary text-foreground resize-none"
                  />
                </div>

                {/* Custom Questions Section inside Assignment Modal */}
                <div className="space-y-3 pt-3 border-t border-border/60">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                        <HelpCircle className="w-4 h-4 text-primary" /> Custom Quiz Questions ({customQuestions.length})
                      </h4>
                      <p className="text-[11px] text-muted-foreground">Add specific questions students must answer for this assignment.</p>
                    </div>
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

                  {customQuestions.length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-border/60 text-center text-muted-foreground">
                      <p className="text-xs">No questions attached yet. Click <strong>"Add Question"</strong> above to create custom multiple-choice questions.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {customQuestions.map((q, qIndex) => (
                        <div
                          key={q.id || qIndex}
                          className="p-3.5 rounded-xl border border-border/80 bg-muted/20 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-primary">Question #{qIndex + 1}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveQuestion(qIndex)}
                              className="h-6 w-6 text-muted-foreground hover:text-destructive cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </Button>
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[11px]">Question Text *</Label>
                            <Input
                              placeholder="e.g. Which chamber pumps blood to the lungs?"
                              value={q.question}
                              onChange={(e) => handleQuestionChange(qIndex, "question", e.target.value)}
                              required
                            />
                          </div>

                          <div className="space-y-1.5">
                            <Label className="text-[11px]">Options (Select the radio button for the correct answer)</Label>
                            <div className="grid grid-cols-2 gap-2">
                              {q.options.map((opt, optIndex) => (
                                <div
                                  key={optIndex}
                                  className={`flex items-center gap-2 p-1.5 rounded-lg border transition-all ${
                                    q.correctAnswer === optIndex
                                      ? "border-emerald-500/60 bg-emerald-500/10"
                                      : "border-border/60 bg-background"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`asg-correct-${qIndex}`}
                                    checked={q.correctAnswer === optIndex}
                                    onChange={() => handleQuestionChange(qIndex, "correctAnswer", optIndex)}
                                    className="w-3.5 h-3.5 text-emerald-600 cursor-pointer"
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
                            <Label className="text-[11px] text-muted-foreground">Explanation / Rationale</Label>
                            <Input
                              placeholder="e.g. The Right Ventricle contracts to pump deoxygenated blood to the lungs via the pulmonary artery."
                              value={q.explanation}
                              onChange={(e) => handleQuestionChange(qIndex, "explanation", e.target.value)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-border/60">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold cursor-pointer gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Assign to Class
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
