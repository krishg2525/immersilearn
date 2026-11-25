import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/context/AuthContext";
import { teacherAPI } from "@/lib/api";
import {
  TEACHER_STATS,
  STUDENT_ROSTER,
  SCHEDULED_CLASSES,
  RECENT_STUDENT_ACTIVITIES,
  CONCEPT_MASTERY_DATA,
} from "@/data/teacherData";
import {
  Users,
  GraduationCap,
  Award,
  Calendar,
  PlusCircle,
  TrendingUp,
  Activity,
  ArrowRight,
  Clock,
  Radio,
  Play,
  Layers,
  Copy,
  School,
} from "lucide-react";
import InteractiveModelViewer from "@/components/viewer/InteractiveModelViewer";

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [liveSessionActive, setLiveSessionActive] = useState(false);
  const [joinCode, setJoinCode] = useState(user?.join_code || "");
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    teacherAPI
      .getJoinCode()
      .then((res) => {
        if (res?.join_code) {
          setJoinCode(res.join_code);
        }
      })
      .catch(() => {});

    teacherAPI
      .getAnalytics()
      .then((res) => {
        if (res?.stats && res.stats.totalStudents > 0) {
          setLiveStats(res.stats);
        }
      })
      .catch(() => {});
  }, []);

  const handleCopyCode = () => {
    if (!joinCode) return;
    navigator.clipboard.writeText(joinCode);
    toast.success(`Class code "${joinCode}" copied! Share with your students to link them.`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Teacher Hero Banner */}
      <div className="border border-border bg-card rounded-md p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block">
              Educator Command Hub • Department of Life Sciences
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Welcome back, {user?.name || "Dr. Rajesh Sharma"}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground pt-0.5">
              {user?.designation || "Senior Biology & STEM Educator"} &bull;{" "}
              <span className="text-foreground font-medium">{user?.institution || "Delhi Public School, R.K. Puram"}</span>
            </p>
            {joinCode && (
              <div className="flex items-center gap-2 pt-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1 font-semibold">
                  <School className="w-3.5 h-3.5 text-primary" /> Class Join Code:
                </span>
                <span className="px-2.5 py-0.5 rounded bg-primary/10 border border-primary/30 font-mono font-bold text-xs text-primary">
                  {joinCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  title="Copy class code"
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button
              onClick={() => setLiveSessionActive(true)}
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded-md h-9 px-4 shadow-none cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5" />
              Launch Live 3D Class
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/teacher/assignments")}
              className="gap-2 border-border hover:bg-muted font-semibold text-xs uppercase tracking-wider rounded-md h-9 px-4 text-foreground cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              New Assignment
            </Button>
          </div>
        </div>
      </div>

      {/* Live 3D Classroom Spotlight Modal / In-Page Section if active */}
      {liveSessionActive && (
        <div className="rounded-md border border-primary/40 bg-card overflow-hidden p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-foreground">Live 3D Classroom Broadcast Mode</h3>
                <p className="text-xs text-muted-foreground">
                  Synchronizing interactive 3D model controls with 46 connected students
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                46 Students Connected
              </Badge>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => setLiveSessionActive(false)}
                className="h-8 text-xs rounded-md cursor-pointer"
              >
                End Session
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[380px] rounded-md overflow-hidden border border-border bg-muted/20 relative">
              <InteractiveModelViewer
                modelPath="/models/human-heart.glb"
                available={true}
                autoRotate={false}
              />
            </div>
            <div className="space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Classroom Annotation Controls
                </h4>
                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-muted/40 text-xs flex items-center justify-between border border-border">
                    <span className="font-medium text-foreground">1. Left Ventricle & Septum</span>
                    <Badge variant="secondary" className="text-[10px]">Broadcasting</Badge>
                  </div>
                  <div className="p-2.5 rounded bg-muted/40 text-xs flex items-center justify-between border border-border">
                    <span className="font-medium text-foreground">2. Aorta & Coronary Flow</span>
                    <Badge variant="outline" className="text-[10px]">Ready</Badge>
                  </div>
                  <div className="p-2.5 rounded bg-muted/40 text-xs flex items-center justify-between border border-border">
                    <span className="font-medium text-foreground">3. Pulmonary Valve & Atrium</span>
                    <Badge variant="outline" className="text-[10px]">Ready</Badge>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded bg-muted/30 border border-border text-xs text-muted-foreground space-y-1">
                <p className="font-semibold text-foreground">Teacher Note:</p>
                <p>Rotate and zoom in on heart chambers; coordinates synchronize live to student viewports.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-border bg-card rounded-md p-5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Total Students</span>
            <Users className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {liveStats ? liveStats.totalStudents : TEACHER_STATS.totalStudents}
            </h3>
            <p className="text-[11px] text-primary font-medium mt-1">
              {liveStats ? `${liveStats.totalStudents} Linked Students` : "Across 3 Active Batches"}
            </p>
          </div>
        </div>

        <div className="border border-border bg-card rounded-md p-5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Avg Quiz Performance</span>
            <Award className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {liveStats ? liveStats.avgQuizScore : TEACHER_STATS.avgQuizScore}%
            </h3>
            <p className="text-[11px] text-primary font-medium mt-1">Auto-graded assessments</p>
          </div>
        </div>

        <div className="border border-border bg-card rounded-md p-5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Class 3D Completion</span>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {liveStats ? liveStats.avgClassCompletion : TEACHER_STATS.avgClassCompletion}%
            </h3>
            <p className="text-[11px] text-muted-foreground mt-1">Interactive 3D modules</p>
          </div>
        </div>

        <div className="border border-border bg-card rounded-md p-5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-[11px]">3D Lab Hours Taught</span>
            <Layers className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {liveStats ? liveStats.hours3DInstruction : TEACHER_STATS.hours3DInstruction} hrs
            </h3>
            <p className="text-[11px] text-muted-foreground mt-1">Spatial Learning Engine</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Scheduled 3D Classes + Activity Feed */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Upcoming 3D Classes & Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Scheduled Live 3D Sessions */}
          <div className="border border-border bg-card rounded-md p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
              <div>
                <h3 className="text-base font-bold text-foreground">Scheduled 3D Interactive Classes</h3>
                <p className="text-xs text-muted-foreground">Upcoming live spatial sessions and virtual lab demonstrations</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLiveSessionActive(true)}
                className="gap-1.5 text-xs font-semibold rounded-md border-border hover:bg-muted text-foreground cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Schedule Session
              </Button>
            </div>

            <div className="space-y-3">
              {SCHEDULED_CLASSES.map((session) => (
                <div
                  key={session.id}
                  className="p-4 rounded-md border border-border/80 bg-muted/20 hover:bg-muted/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-foreground">{session.title}</h4>
                      <Badge
                        variant="secondary"
                        className={`text-[10px] ${
                          session.status === "Starting Soon"
                            ? "bg-primary/10 text-primary border border-primary/20 font-semibold"
                            : "bg-muted text-muted-foreground border border-border"
                        }`}
                      >
                        {session.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Batch: <span className="font-medium text-foreground">{session.batch}</span> &bull; 3D Model:{" "}
                      <span className="font-medium text-primary">{session.modelName}</span>
                    </p>
                    <div className="flex items-center gap-4 text-[11px] text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" /> {session.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" /> {session.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-muted-foreground" /> {session.registeredStudents} Students
                      </span>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => setLiveSessionActive(true)}
                    className="gap-1.5 shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs rounded-md h-8 px-3 shadow-none cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" /> Start Broadcast
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Diagnostic Concept Mastery Quick Peek */}
          <div className="border border-border bg-card rounded-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div>
                <h3 className="text-base font-bold text-foreground">Student Concept Diagnostics</h3>
                <p className="text-xs text-muted-foreground">Topic comprehension based on 3D quiz & lab attempts</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/teacher/analytics")}
                className="gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
              >
                View Analytics <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="space-y-3.5">
              {CONCEPT_MASTERY_DATA.slice(0, 4).map((item) => (
                <div key={item.concept} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{item.concept}</span>
                    <span className="font-semibold text-primary">{item.mastery}% Mastery</span>
                  </div>
                  <Progress value={item.mastery} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Real-time Student Activity Feed & Top Performers */}
        <div className="space-y-6">
          {/* Live Student Activity Feed */}
          <div className="border border-border bg-card rounded-md p-6 space-y-4">
            <div className="pb-3 border-b border-border">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                Live Student Activity
              </h3>
              <p className="text-xs text-muted-foreground">Real-time interactions from your classes</p>
            </div>

            <div className="space-y-3">
              {RECENT_STUDENT_ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="p-3 rounded-md bg-muted/20 border border-border/80 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{act.student}</span>
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 border-border">
                      {act.badge}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">{act.action}</p>
                  <p className="text-[10px] text-muted-foreground font-mono">{act.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Roster Peek */}
          <div className="border border-border bg-card rounded-md p-6 space-y-4">
            <div className="pb-3 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Class Roster Summary</h3>
                <p className="text-[11px] text-muted-foreground">Quick access to student progress</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/teacher/students")}
                className="h-7 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
              >
                All Students
              </Button>
            </div>

            <div className="space-y-2.5">
              {STUDENT_ROSTER.slice(0, 3).map((std) => (
                <div
                  key={std.id}
                  onClick={() => navigate("/teacher/students")}
                  className="p-2.5 rounded-md bg-muted/20 hover:bg-muted/40 border border-border/80 cursor-pointer flex items-center justify-between transition-colors"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground">{std.name}</p>
                    <p className="text-[10px] text-muted-foreground">{std.batchName} &bull; Score: {std.avgQuizScore}%</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      std.status === "Top Performer"
                        ? "text-primary border-primary/30"
                        : "text-muted-foreground border-border"
                    }`}
                  >
                    {std.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
