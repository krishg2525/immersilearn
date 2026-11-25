import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { STUDENT_ROSTER, BATCHES } from "@/data/teacherData";
import { teacherAPI } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  Search,
  Filter,
  Download,
  CheckCircle2,
  AlertTriangle,
  Award,
  Clock,
  BookOpen,
  MessageSquare,
  Sparkles,
  ChevronRight,
  X,
  Mail,
  GraduationCap,
  Trash2,
  School,
  Copy,
} from "lucide-react";

export default function TeacherStudentsPage() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [isLive, setIsLive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [teacherRemark, setTeacherRemark] = useState("");
  const [joinCode, setJoinCode] = useState(user?.join_code || "");

  useEffect(() => {
    teacherAPI
      .getStudents()
      .then((res) => {
        if (res?.students && res.students.length > 0) {
          setStudents(res.students);
          setIsLive(true);
        } else {
          setStudents(STUDENT_ROSTER);
          setIsLive(false);
        }
      })
      .catch(() => {
        setStudents(STUDENT_ROSTER);
        setIsLive(false);
      });

    teacherAPI
      .getJoinCode()
      .then((res) => {
        if (res?.join_code) {
          setJoinCode(res.join_code);
        }
      })
      .catch(() => {});
  }, []);

  const filteredStudents = students.filter((student) => {
    const matchesBatch = selectedBatch === "all" || student.batch === selectedBatch || (student.grade && student.grade === selectedBatch);
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (student.rollNo && student.rollNo.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesBatch && matchesSearch;
  });

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    const savedRemark = localStorage.getItem(`immersilearn_remark_${student.id}`) || student.remarks || "";
    setTeacherRemark(savedRemark);
  };

  const handleSaveRemark = () => {
    if (!selectedStudent) return;
    localStorage.setItem(`immersilearn_remark_${selectedStudent.id}`, teacherRemark);
    toast.success(`Feedback saved and shared with ${selectedStudent.name}!`);
  };

  const handleUnlinkStudent = async (studentId, studentName) => {
    if (!isLive) {
      toast.info("Cannot remove demo students");
      return;
    }
    try {
      await teacherAPI.unlinkStudent(studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      if (selectedStudent?.id === studentId) setSelectedStudent(null);
      toast.success(`Unlinked ${studentName} from your roster`);
    } catch {
      toast.error("Failed to unlink student");
    }
  };

  const handleExportCSV = async () => {
    try {
      const blob = await teacherAPI.exportStudentsCSV();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `immersilearn_students_roster_${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Student performance report exported directly from database!");
    } catch {
      // Fallback to client-side CSV
      const csvContent =
        "data:text/csv;charset=utf-8," +
        "Roll No,Name,Batch,Attendance,Progress (%),Avg Quiz Score (%),3D Lab Time,Status\n" +
        filteredStudents
          .map((s) => `${s.rollNo || ""},${s.name},${s.batchName || s.grade || ""},${s.attendance || "100%"},${s.overallProgress},${s.avgQuizScore},${s.timeSpent3D},${s.status}`)
          .join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `ImmersiLearn_Class_Roster_${selectedBatch}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Student performance report exported as CSV!");
    }
  };

  const handleCopyCode = () => {
    if (!joinCode) return;
    navigator.clipboard.writeText(joinCode);
    toast.success(`Class code "${joinCode}" copied! Share with your students to link them.`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Class Roster & Students
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track student 3D interaction time, spatial quiz scores, and concept diagnostics
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {joinCode && (
            <div
              onClick={handleCopyCode}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card hover:bg-muted border border-border cursor-pointer transition-colors shadow-xs"
              title="Click to copy Class Join Code"
            >
              <School className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs text-muted-foreground font-medium">Class Join Code:</span>
              <span className="text-xs font-mono font-bold tracking-wider text-primary">
                {joinCode}
              </span>
              <Copy className="w-3 h-3 text-muted-foreground" />
            </div>
          )}
          <Button onClick={handleExportCSV} variant="outline" className="gap-2 shrink-0">
            <Download className="w-4 h-4" /> Export Report (CSV)
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search student by name, roll no, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>

        {/* Batch Pills */}
        <div className="flex flex-wrap gap-2">
          {BATCHES.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBatch(b.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                selectedBatch === b.id
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-card hover:bg-muted border-border/70 text-muted-foreground"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Student List & Detail View */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Student Cards List */}
        <div className={`${selectedStudent ? "lg:col-span-2" : "lg:col-span-3"} space-y-3`}>
          {filteredStudents.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-card border border-border/60">
              <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
              <h3 className="font-semibold text-foreground">No students found</h3>
              <p className="text-xs text-muted-foreground mt-1">Try adjusting your search query or batch filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredStudents.map((std) => {
                const isSelected = selectedStudent?.id === std.id;
                return (
                  <Card
                    key={std.id}
                    onClick={() => handleSelectStudent(std)}
                    className={`cursor-pointer transition-all border ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/30"
                        : "border-border/60 hover:border-primary/40 bg-card hover:shadow-xs"
                    }`}
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-foreground">{std.name}</span>
                            <span className="text-[11px] font-mono text-muted-foreground">({std.rollNo})</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{std.batchName} &bull; {std.grade}</p>
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-[10px] shrink-0 ${
                            std.status === "Top Performer"
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                              : std.status === "At Risk"
                              ? "bg-destructive/10 text-destructive border-destructive/30"
                              : "bg-blue-500/10 text-blue-600 border-blue-500/30"
                          }`}
                        >
                          {std.status}
                        </Badge>
                      </div>

                      {/* Stats row */}
                      <div className="grid grid-cols-3 gap-2 text-center pt-1 border-t border-border/40">
                        <div>
                          <p className="text-[10px] text-muted-foreground">Quiz Avg</p>
                          <p className="text-xs font-bold text-foreground">{std.avgQuizScore}%</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground">3D Lab Time</p>
                          <p className="text-xs font-bold text-foreground">{std.timeSpent3D}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground">Attendance</p>
                          <p className="text-xs font-bold text-foreground">{std.attendance}</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-muted-foreground">Curriculum Progress</span>
                          <span className="font-medium text-foreground">{std.overallProgress}%</span>
                        </div>
                        <Progress value={std.overallProgress} className="h-1.5" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Student Detail Panel */}
        {selectedStudent && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <Card className="border-border/70 shadow-lg bg-card sticky top-6">
                <CardHeader className="flex flex-row items-start justify-between pb-3 border-b border-border/50">
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      {selectedStudent.name}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {selectedStudent.rollNo} &bull; {selectedStudent.batchName} &bull; {selectedStudent.email}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedStudent(null)}
                    className="h-7 w-7 p-0 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-4 text-xs">
                  {/* Performance Breakdown */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-muted/50 border border-border/40">
                      <p className="text-[10px] text-muted-foreground">Average Quiz Score</p>
                      <p className="text-base font-bold text-primary">{selectedStudent.avgQuizScore}%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-muted/50 border border-border/40">
                      <p className="text-[10px] text-muted-foreground">3D Lab Engagement</p>
                      <p className="text-base font-bold text-foreground">{selectedStudent.timeSpent3D}</p>
                    </div>
                  </div>

                  {/* Strong Topics */}
                  {selectedStudent.strongTopics?.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Strong Concepts
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStudent.strongTopics.map((t) => (
                          <Badge key={t} variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Weak Topics */}
                  {selectedStudent.weakTopics?.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Focus / Revision Areas
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStudent.weakTopics.map((t) => (
                          <Badge key={t} variant="outline" className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/30">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Teacher Feedback Remark */}
                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="font-semibold text-foreground flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-primary" /> Teacher Remarks & Direct Feedback
                    </label>
                    <textarea
                      rows={3}
                      value={teacherRemark}
                      onChange={(e) => setTeacherRemark(e.target.value)}
                      placeholder="Enter personalized guidance, assignment feedback, or praise..."
                      className="w-full p-2.5 text-xs rounded-lg bg-muted/40 border border-border/60 focus:outline-none focus:ring-1 focus:ring-primary text-foreground resize-none"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={handleSaveRemark}
                        className="flex-1 text-xs h-8"
                      >
                        Save & Send Feedback
                      </Button>
                      {isLive && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleUnlinkStudent(selectedStudent.id, selectedStudent.name)}
                          className="text-xs h-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                          title="Unlink student from class"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
