import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { useTheme } from "@/hooks/useTheme";
import { studentAPI, authAPI } from "@/lib/api";
import courses from "@/data/courses";
import {
  User,
  Mail,
  GraduationCap,
  BookOpen,
  Trophy,
  Clock,
  Settings,
  Bell,
  Palette,
  Accessibility,
  LogOut,
  Sun,
  Moon,
  Languages,
  School,
  Target,
} from "lucide-react";

export default function ProfilePage() {
  const { user, logout, updateProfile } = useAuth();
  const { progress, getAverageQuizScore } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [editName, setEditName] = useState(user?.name || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [editGrade, setEditGrade] = useState(user?.grade || "Class 10");
  const [editLanguage, setEditLanguage] = useState(user?.language || "English");
  const [editBoard, setEditBoard] = useState(user?.board || "CBSE");
  const [editLearningGoal, setEditLearningGoal] = useState(user?.learningGoal || "3D & Spatial Concept Mastery");
  const [editDailyGoal, setEditDailyGoal] = useState(user?.dailyGoal || "30 mins/day");
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [isLinking, setIsLinking] = useState(false);
  const [linkedTeacher, setLinkedTeacher] = useState(user?.linkedTeacher || null);

  useEffect(() => {
    let mounted = true;
    authAPI.getMe().then((res) => {
      if (mounted && res?.user) {
        if (res.user.linkedTeacher) {
          setLinkedTeacher(res.user.linkedTeacher);
        }
      }
    }).catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSaveProfile = () => {
    updateProfile({ name: editName, email: editEmail });
    toast.success("Profile updated successfully!");
  };

  const handleSaveAcademic = () => {
    updateProfile({
      grade: editGrade,
      language: editLanguage,
      board: editBoard,
      learningGoal: editLearningGoal,
      dailyGoal: editDailyGoal,
    });
    toast.success("Academic preferences updated!");
  };

  const handleLinkTeacher = async (e) => {
    e.preventDefault();
    if (!joinCodeInput.trim() || joinCodeInput.trim().length !== 6) {
      toast.error("Please enter a valid 6-character class code");
      return;
    }
    setIsLinking(true);
    try {
      const res = await studentAPI.linkTeacher(joinCodeInput.trim().toUpperCase());
      toast.success(res?.detail || "Successfully linked to your teacher's class!");
      setJoinCodeInput("");
      const meRes = await authAPI.getMe();
      if (meRes?.user?.linkedTeacher) {
        setLinkedTeacher(meRes.user.linkedTeacher);
      }
    } catch (err) {
      toast.error(err?.message || "Invalid class join code");
    } finally {
      setIsLinking(false);
    }
  };

  const handleUnlinkTeacher = async () => {
    try {
      await studentAPI.unlinkTeacher();
      setLinkedTeacher(null);
      toast.info("Unlinked from teacher's class. You are now in self-study mode.");
    } catch (err) {
      toast.error(err?.message || "Failed to unlink teacher");
    }
  };

  const learningHours = Math.round(progress.learningTime / 60);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {/* Profile Header */}
        <Card className="mb-6 border-border/50">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                  {user?.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-xl font-bold mb-1">{user?.name || "User"}</h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1 justify-center sm:justify-start">
                  <Mail className="w-3.5 h-3.5" /> {user?.email || ""}
                </p>
                <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                  <Badge variant="secondary" className="gap-1">
                    <GraduationCap className="w-3 h-3" /> {user?.grade || "Class 10"}
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Languages className="w-3 h-3" /> {user?.language || "English"}
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <School className="w-3 h-3" /> {user?.board || "CBSE"}
                  </Badge>
                  {user?.dailyGoal && (
                    <Badge variant="outline" className="gap-1">
                      <Clock className="w-3 h-3" /> {user.dailyGoal}
                    </Badge>
                  )}
                  {user?.learningGoal && (
                    <Badge variant="outline" className="gap-1 text-primary border-primary/30">
                      <Target className="w-3 h-3" /> {user.learningGoal}
                    </Badge>
                  )}
                  {user?.subjects?.map((s) => (
                    <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-xl font-bold text-primary">
                  {courses.filter((c) => c.isAvailable !== false && progress.enrolledCourses.includes(c.id)).length}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center">
                  <BookOpen className="w-3 h-3" /> Enrolled
                </p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-emerald-500">
                  {progress.completedCourses.filter((id) => courses.some((c) => c.isAvailable !== false && c.id === id)).length}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center">
                  <Trophy className="w-3 h-3" /> Completed
                </p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-violet-500">{getAverageQuizScore()}%</p>
                <p className="text-xs text-muted-foreground">Avg Score</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-teal-500">{learningHours}h</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center">
                  <Clock className="w-3 h-3" /> Learning
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Settings className="w-5 h-5" /> Settings
        </h2>

        <Accordion type="single" collapsible className="space-y-2">
          {/* Account */}
          <AccordionItem value="account" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Account</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profile-name">Full Name</Label>
                  <Input id="profile-name" value={editName} onChange={(e) => setEditName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email</Label>
                  <Input id="profile-email" type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
                </div>
                <Button size="sm" onClick={handleSaveProfile}>Save Changes</Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Academic Preferences */}
          <AccordionItem value="academic" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <School className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Academic Preferences</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="academic-grade">Class / Grade</Label>
                    <select
                      id="academic-grade"
                      value={editGrade}
                      onChange={(e) => setEditGrade(e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {["Class 9", "Class 10"].map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="academic-lang">Learning Language</Label>
                    <select
                      id="academic-lang"
                      value={editLanguage}
                      onChange={(e) => setEditLanguage(e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi (हिन्दी)</option>
                      <option value="Hinglish">Hinglish</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="academic-board">Education Board</Label>
                    <select
                      id="academic-board"
                      value={editBoard}
                      onChange={(e) => setEditBoard(e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {["CBSE"].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="academic-daily">Daily Study Target</Label>
                    <select
                      id="academic-daily"
                      value={editDailyGoal}
                      onChange={(e) => setEditDailyGoal(e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      {["15 mins/day", "30 mins/day", "45 mins/day", "60 mins/day"].map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="academic-goal">Primary Learning Goal</Label>
                  <select
                    id="academic-goal"
                    value={editLearningGoal}
                    onChange={(e) => setEditLearningGoal(e.target.value)}
                    className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="3D & Spatial Concept Mastery">3D & Spatial Concept Mastery</option>
                    <option value="Board Exam Preparation">Board Exam Preparation</option>
                    <option value="Competitive Exams & Olympiads">Competitive Exams & Olympiads</option>
                    <option value="Curiosity & Self-Paced">Curiosity & Self-Paced</option>
                  </select>
                </div>

                <Button size="sm" onClick={handleSaveAcademic}>Save Academic Preferences</Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Teacher & Class Connection */}
          <AccordionItem value="teacher-class" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <School className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Class & Educator Connection</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              {linkedTeacher ? (
                <div className="space-y-3 p-3.5 rounded-lg border border-primary/20 bg-primary/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase font-bold text-primary tracking-wider">Linked Educator</p>
                      <h4 className="text-sm font-bold text-foreground mt-0.5">{linkedTeacher.name}</h4>
                      <p className="text-xs text-muted-foreground">{linkedTeacher.institution || "School / Institution"}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{linkedTeacher.email}</p>
                    </div>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 text-xs">
                      Active Class
                    </Badge>
                  </div>
                  <div className="pt-2 border-t border-border/40 flex justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={handleUnlinkTeacher}
                    >
                      Unlink from Class
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Connect directly with your school science teacher by entering their 6-character class join code. Your teacher will be able to review your 3D progress and assign modules.
                  </p>
                  <form onSubmit={handleLinkTeacher} className="space-y-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="inputJoinCode" className="text-xs font-semibold">
                        Educator's 6-Character Class Code
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          id="inputJoinCode"
                          placeholder="e.g. A3K9XZ"
                          value={joinCodeInput}
                          onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                          maxLength={6}
                          className="uppercase font-mono text-xs tracking-wider max-w-[200px]"
                        />
                        <Button type="submit" size="sm" disabled={isLinking}>
                          {isLinking ? "Connecting..." : "Connect Class"}
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>

          {/* Notifications */}
          <AccordionItem value="notifications" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Notifications</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-3">
                {[
                  { label: "Course updates", desc: "New lessons and content" },
                  { label: "Quiz reminders", desc: "Upcoming quiz deadlines" },
                  { label: "Progress reports", desc: "Weekly learning summaries" },
                ].map((notif) => (
                  <div key={notif.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{notif.label}</p>
                      <p className="text-xs text-muted-foreground">{notif.desc}</p>
                    </div>
                    <Checkbox defaultChecked />
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Theme */}
          <AccordionItem value="theme" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <Palette className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Theme</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Toggle between light and dark themes</p>
                </div>
                <Button variant="outline" size="sm" onClick={toggleTheme} className="gap-2">
                  {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {theme === "dark" ? "Light" : "Dark"}
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Accessibility */}
          <AccordionItem value="accessibility" className="border border-border/50 rounded-xl px-0 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
              <div className="flex items-center gap-3">
                <Accessibility className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Accessibility</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-3">
                {[
                  { label: "Reduce animations", desc: "Minimize motion effects" },
                  { label: "High contrast", desc: "Increase color contrast" },
                  { label: "Large text", desc: "Increase font sizes" },
                ].map((a11y) => (
                  <div key={a11y.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{a11y.label}</p>
                      <p className="text-xs text-muted-foreground">{a11y.desc}</p>
                    </div>
                    <Checkbox />
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full mt-6 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" /> Log Out
        </Button>
      </motion.div>
    </div>
  );
}
