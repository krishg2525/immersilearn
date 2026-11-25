import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import courses from "@/data/courses";
import models from "@/data/models";
import {
  BookOpen,
  PlusCircle,
  Clock,
  Eye,
  X,
  Boxes,
} from "lucide-react";

export default function TeacherCoursesPage() {
  const navigate = useNavigate();
  const [courseList, setCourseList] = useState(courses);
  const [modalOpen, setModalOpen] = useState(false);

  // New Lesson State
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [grade, setGrade] = useState("Class 10");
  const [selectedModelId, setSelectedModelId] = useState("human-heart");
  const [duration, setDuration] = useState("45 mins");
  const [objectives, setObjectives] = useState("Identify anatomical structures in 3D\nUnderstand physiological pathways\nComplete the interactive spatial assessment");

  const handleCreateLesson = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a lesson title");
      return;
    }

    const newLessonObj = {
      id: `lesson-custom-${Date.now()}`,
      title,
      subject,
      grade,
      duration,
      type: "3d-lesson",
      modelId: selectedModelId,
      objectives: objectives.split("\n").filter(Boolean),
    };

    toast.success(`3D Lesson "${title}" published to your class curriculum!`);
    setModalOpen(false);
    setTitle("");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            3D Lesson & Curriculum Studio
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Build, assign, and customize interactive 3D spatial science modules
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)} className="gap-2 shrink-0">
          <PlusCircle className="w-4 h-4" /> Create 3D Lesson
        </Button>
      </div>

      {/* Courses & Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courseList.map((course) => (
          <Card key={course.id} className="border-border/60 hover:border-primary/40 transition-all flex flex-col justify-between shadow-sm">
            <div>
              <div className="h-40 relative rounded-t-xl overflow-hidden bg-gradient-to-br from-primary/15 via-muted/50 to-muted/20 flex items-center justify-center">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center space-y-1">
                    <Boxes className="w-10 h-10 text-primary/40 mx-auto" />
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
                      3D Spatial Module
                    </span>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-xs text-xs font-semibold">
                    {course.subject}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {course.has3D && (
                    <Badge variant="outline" className="bg-primary/20 text-primary border-primary/40 text-[10px]">
                      3D
                    </Badge>
                  )}
                  {course.hasAR && (
                    <Badge variant="outline" className="bg-emerald-500/20 text-emerald-500 border-emerald-500/40 text-[10px]">
                      AR
                    </Badge>
                  )}
                  {course.hasVR && (
                    <Badge variant="outline" className="bg-purple-500/20 text-purple-500 border-purple-500/40 text-[10px]">
                      VR
                    </Badge>
                  )}
                </div>
              </div>

              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2 text-xs">
                  {course.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 text-xs">
                <div className="flex items-center justify-between text-muted-foreground pt-1 border-t border-border/40">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-primary" /> {course.lessons?.length || 4} Lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary" /> {course.duration}
                  </span>
                  <span className="text-foreground font-semibold">
                    {course.level}
                  </span>
                </div>
              </CardContent>
            </div>

            <div className="p-4 pt-0 flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/course/${course.id}`)}
                className="flex-1 text-xs gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" /> Preview Lesson
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  toast.success(`Assigned "${course.title}" to Class 10-A and 10-B!`);
                }}
                className="text-xs gap-1.5"
              >
                Assign Batch
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Create 3D Lesson Dialog / Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border border-border/70 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              <div className="p-5 border-b border-border/50 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Boxes className="w-5 h-5 text-primary" /> Create New 3D Spatial Lesson
                  </h3>
                  <p className="text-xs text-muted-foreground">Attach 3D models and define learning objectives</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                  className="h-8 w-8 p-0 rounded-full"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <form onSubmit={handleCreateLesson} className="p-5 space-y-4 text-xs">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Lesson Title</Label>
                  <Input
                    type="text"
                    placeholder="e.g. 3D Cardiac Cycle & Valve Mechanism"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Subject</Label>
                    <Input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Target Grade / Batch</Label>
                    <Input
                      type="text"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Attach 3D Interactive Model</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {models.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedModelId(m.id)}
                        className={`p-2 rounded-lg border text-left flex items-center gap-2 transition-all ${
                          selectedModelId === m.id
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
                  <Label className="text-xs font-semibold">Learning Objectives (One per line)</Label>
                  <textarea
                    rows={3}
                    value={objectives}
                    onChange={(e) => setObjectives(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-muted/40 border border-border/60 focus:outline-none focus:ring-1 focus:ring-primary text-foreground resize-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setModalOpen(false)}
                    className="w-1/3"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="w-2/3">
                    Publish 3D Lesson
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
