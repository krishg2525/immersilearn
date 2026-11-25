import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import {
  GraduationCap,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Languages,
  BookOpen,
  Target,
  Clock,
  Sparkles,
  School,
  User,
  Briefcase,
  Building2,
  Boxes,
  Award,
} from "lucide-react";

const GRADES = [
  "Class 9",
  "Class 10",
];

const TEACHER_GRADES = [
  "Class 9 (Secondary Science)",
  "Class 10 (Secondary Science)",
];

const LANGUAGES = [
  { id: "English", label: "English", sublabel: "Standard English instruction" },
  { id: "Hindi", label: "Hindi (हिन्दी)", sublabel: "Hindi explanations & terminology" },
  { id: "Hinglish", label: "Hinglish", sublabel: "Bilingual English + Hindi" },
];

const BOARDS = [
  "CBSE",
];

const LEARNING_GOALS = [
  { id: "3D & Spatial Concept Mastery", title: "3D & Spatial Mastery", desc: "Understand difficult scientific concepts visually" },
  { id: "Board Exam Preparation", title: "Board Exam Prep", desc: "Score top marks in school & board evaluations" },
  { id: "Competitive Exams & Olympiads", title: "Olympiads & Competitive", desc: "Foundation for NEET, JEE & Olympiads" },
  { id: "Curiosity & Self-Paced", title: "Self-Paced Curiosity", desc: "Explore science and technology hands-on" },
];

const STUDENT_SUBJECTS = [
  "Human Anatomy",
  "Solar System & Space",
  "Cell Biology",
  "Electric Circuits",
  "Chemistry",
  "Environmental Science",
];

const TEACHER_SUBJECTS = [
  "Human Anatomy & Biology",
  "Physics & Electricity",
  "Solar System & Space",
  "Cellular & Molecular Biology",
  "Chemistry & Reactions",
  "STEM & Robotics",
];

const TEACHER_TOOLS = [
  "3D Model Dissections",
  "Live Class Quizzes",
  "AR/VR Immersive Mode",
  "Homework & Grading",
  "Student Analytics",
];

const DAILY_GOALS = [
  "15 mins/day",
  "30 mins/day",
  "45 mins/day",
  "60 mins/day",
];

export default function SignupPage() {
  const [role, setRole] = useState("student");
  const [step, setStep] = useState(1);

  // Step 1: Account
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  // Step 2: Student Academic Profile
  const [grade, setGrade] = useState("Class 10");
  const [language, setLanguage] = useState("English");
  const [board, setBoard] = useState("CBSE");
  const [learningGoal, setLearningGoal] = useState("3D & Spatial Concept Mastery");
  const [selectedStudentSubjects, setSelectedStudentSubjects] = useState(["Human Anatomy", "Cell Biology", "Solar System & Space"]);
  const [dailyGoal, setDailyGoal] = useState("30 mins/day");
  const [joinCode, setJoinCode] = useState("");

  // Step 2: Teacher Profile
  const [designation, setDesignation] = useState("Senior Science Teacher");
  const [institution, setInstitution] = useState("Delhi Public School");
  const [department, setDepartment] = useState("Department of Science");
  const [selectedTeacherGrades, setSelectedTeacherGrades] = useState(["Class 9 (Secondary Science)", "Class 10 (Secondary Science)"]);
  const [selectedTeacherSubjects, setSelectedTeacherSubjects] = useState(["Human Anatomy & Biology", "Cellular & Molecular Biology"]);
  const [selectedTeacherTools, setSelectedTeacherTools] = useState(["3D Model Dissections", "Live Class Quizzes", "Student Analytics"]);
  const [inviteCode, setInviteCode] = useState("IMMERSI-TEACH-2026");
  const [consentResearch, setConsentResearch] = useState(true);

  const [error, setError] = useState("");
  const { signup, isLoading } = useAuth();
  const navigate = useNavigate();

  const toggleStudentSubject = (subj) => {
    setSelectedStudentSubjects((prev) =>
      prev.includes(subj) ? prev.filter((s) => s !== subj) : [...prev, subj]
    );
  };

  const toggleTeacherGrade = (g) => {
    setSelectedTeacherGrades((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  };

  const toggleTeacherSubject = (s) => {
    setSelectedTeacherSubjects((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  };

  const toggleTeacherTool = (t) => {
    setSelectedTeacherTools((prev) =>
      prev.includes(t) ? prev.filter((item) => item !== t) : [...prev, t]
    );
  };

  const handleStep1Next = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
      setError("Password must contain at least one letter and one number");
      return;
    }
    if (!agreed) {
      setError("Please agree to the terms and conditions");
      return;
    }

    setStep(2);
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setError("");

    let profileData;
    if (role === "teacher") {
      if (!institution.trim()) {
        setError("Please enter your institution or school name");
        return;
      }
      profileData = {
        role: "teacher",
        designation,
        institution,
        department,
        teachingGrades: selectedTeacherGrades,
        subjects: selectedTeacherSubjects,
        teachingTools: selectedTeacherTools,
        language,
        inviteCode,
      };
    } else {
      if (!grade || !language || !board) {
        setError("Please select your class, language, and education board");
        return;
      }
      profileData = {
        role: "student",
        grade,
        language,
        board,
        learningGoal,
        subjects: selectedStudentSubjects.length > 0 ? selectedStudentSubjects : ["Human Anatomy", "Electric Circuits"],
        dailyGoal,
        consentResearch,
        join_code: joinCode.trim() ? joinCode.trim().toUpperCase() : undefined,
      };
    }

    const result = await signup(name, email, password, profileData);
    if (result.success) {
      if (result.warning) {
        toast.warning(result.warning);
      }
      if (role === "teacher") {
        toast.success(`Welcome to ImmersiLearn Educator Portal, ${name}! Your teacher studio is ready.`);
        navigate("/teacher/dashboard");
      } else {
        toast.success(`Welcome to ImmersiLearn, ${name}! Your personalized dashboard is ready.`);
        navigate("/dashboard");
      }
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
      <motion.div
        className="w-full max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="flex items-center justify-center mb-6 cursor-pointer">
          <span className="text-2xl font-extrabold tracking-tight text-foreground">
            Immersi<span className="text-primary">Learn</span>
          </span>
        </Link>

        <Card className="border-border/50 shadow-xl overflow-hidden backdrop-blur-sm">
          {/* Progress Header */}
          <div className="bg-muted/40 border-b border-border/40 px-6 py-3.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-medium">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  step === 1
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-emerald-500 text-white"
                }`}
              >
                {step > 1 ? <CheckCircle2 className="w-4 h-4" /> : "1"}
              </span>
              <span className={step === 1 ? "text-foreground font-semibold" : "text-muted-foreground"}>
                Account Details
              </span>
            </div>

            <div className="h-0.5 w-12 bg-border relative">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: step === 1 ? "0%" : "100%" }}
              />
            </div>

            <div className="flex items-center gap-2 font-medium">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  step === 2
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                2
              </span>
              <span className={step === 2 ? "text-foreground font-semibold" : "text-muted-foreground"}>
                {role === "teacher" ? "Educator Profile" : "Student Profile"}
              </span>
            </div>
          </div>

          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold">
              {step === 1
                ? "Create your account"
                : role === "teacher"
                ? "Set up your Educator Studio"
                : "Customize your learning experience"}
            </CardTitle>
            <CardDescription>
              {step === 1
                ? "Join the next generation of interactive 3D spatial learning and teaching"
                : role === "teacher"
                ? "Configure your school, teaching grades, and 3D visual curriculum tools"
                : "Help us curate the right lessons, curriculum, and language for you"}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-3">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleStep1Next}
                  className="space-y-4"
                >
                  {/* Role Selector Tabs */}
                  <div>
                    <Label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                      Select Account Type
                    </Label>
                    <div className="grid grid-cols-2 p-1 bg-muted/70 rounded-xl border border-border/40">
                      <button
                        type="button"
                        onClick={() => setRole("student")}
                        className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          role === "student"
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <User className="w-3.5 h-3.5" />
                        Student / Learner
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("teacher")}
                        className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          role === "teacher"
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Briefcase className="w-3.5 h-3.5" />
                        Teacher / Educator
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">{role === "teacher" ? "Teacher / Educator Full Name" : "Full Name"}</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder={role === "teacher" ? "e.g. Dr. Rajesh Sharma or Prof. Sunita Rao" : "e.g. Rahul Sharma or Priya Verma"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={role === "teacher" ? "teacher@school.edu" : "you@example.com"}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="At least 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <Checkbox id="terms" checked={agreed} onCheckedChange={setAgreed} className="mt-0.5" />
                    <Label htmlFor="terms" className="text-sm font-normal text-muted-foreground leading-snug">
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:underline">Terms of Service</a>{" "}
                      and{" "}
                      <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                    </Label>
                  </div>

                  <Button type="submit" className="w-full gap-2 mt-2">
                    Continue to {role === "teacher" ? "Educator Profile" : "Student Profile"} <ArrowRight className="w-4 h-4" />
                  </Button>

                  <p className="text-center text-sm text-muted-foreground pt-3">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary font-medium hover:underline">
                      Sign in
                    </Link>
                  </p>
                </motion.form>
              ) : role === "teacher" ? (
                /* Teacher Step 2 */
                <motion.form
                  key="step2-teacher"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleFinalSubmit}
                  className="space-y-4"
                >
                  {/* Institution Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="flex items-center gap-1.5 text-xs font-semibold">
                        <Building2 className="w-3.5 h-3.5 text-primary" /> Institution / School Name
                      </Label>
                      <Input
                        type="text"
                        placeholder="e.g. Delhi Public School, R.K. Puram"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="flex items-center gap-1.5 text-xs font-semibold">
                        <Award className="w-3.5 h-3.5 text-primary" /> Designation / Title
                      </Label>
                      <Input
                        type="text"
                        placeholder="e.g. Senior Biology Teacher / HOD"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Teaching Grades */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-xs font-semibold mb-2">
                      <School className="w-3.5 h-3.5 text-primary" /> Classes / Batches You Teach
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {TEACHER_GRADES.map((g) => {
                        const isSelected = selectedTeacherGrades.includes(g);
                        return (
                          <button
                            key={g}
                            type="button"
                            onClick={() => toggleTeacherGrade(g)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                              isSelected
                                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                                : "bg-card hover:bg-muted border-border/70 text-foreground"
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Teaching Subjects */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-xs font-semibold mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-primary" /> Subjects & Specialization
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {TEACHER_SUBJECTS.map((s) => {
                        const isSelected = selectedTeacherSubjects.includes(s);
                        return (
                          <button
                            key={s}
                            type="button"
                            onClick={() => toggleTeacherSubject(s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                              isSelected
                                ? "bg-primary/15 text-primary border-primary/40 font-semibold"
                                : "bg-card hover:bg-muted border-border/70 text-muted-foreground"
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3D Tools of Interest */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-xs font-semibold mb-2">
                      <Boxes className="w-3.5 h-3.5 text-primary" /> Preferred 3D Teaching Tools
                    </Label>
                    <div className="flex flex-wrap gap-1.5">
                      {TEACHER_TOOLS.map((tool) => {
                        const isSelected = selectedTeacherTools.includes(tool);
                        return (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => toggleTeacherTool(tool)}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all ${
                              isSelected
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card hover:bg-muted border-border/60 text-muted-foreground"
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}
                            {tool}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Medium of Instruction */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-xs font-semibold mb-2">
                      <Languages className="w-3.5 h-3.5 text-primary" /> Medium of Instruction
                    </Label>
                    <div className="grid grid-cols-3 gap-2">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() => setLanguage(lang.id)}
                          className={`p-2 rounded-lg text-center border transition-all ${
                            language === lang.id
                              ? "bg-primary/10 border-primary text-foreground font-semibold"
                              : "bg-card hover:bg-muted border-border/70 text-foreground text-xs"
                          }`}
                        >
                          <p className="text-xs font-semibold">{lang.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Educator Invite Code */}
                  <div className="space-y-1.5">
                    <Label htmlFor="inviteCode" className="text-xs font-semibold">
                      Educator Invite / Verification Code
                    </Label>
                    <Input
                      id="inviteCode"
                      type="text"
                      placeholder="e.g. IMMERSI-TEACH-2026"
                      value={inviteCode}
                      onChange={(e) => setInviteCode(e.target.value)}
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 gap-2" disabled={isLoading}>
                      {isLoading ? "Setting up Educator Studio..." : "Launch Educator Dashboard"}
                    </Button>
                  </div>
                </motion.form>
              ) : (
                /* Student Step 2 */
                <motion.form
                  key="step2-student"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleFinalSubmit}
                  className="space-y-5"
                >
                  {/* 1. Class / Grade Selection */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <School className="w-4 h-4 text-primary" /> Select Your Class / Grade
                    </Label>
                    <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                      {GRADES.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGrade(g)}
                          className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition-all text-center ${
                            grade === g
                              ? "bg-primary text-primary-foreground border-primary shadow-sm"
                              : "bg-card hover:bg-muted border-border/70 text-foreground"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Preferred Learning Language */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <Languages className="w-4 h-4 text-primary" /> Preferred Learning Language
                    </Label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() => setLanguage(lang.id)}
                          className={`p-2.5 rounded-lg text-left border transition-all ${
                            language === lang.id
                              ? "bg-primary/10 border-primary text-foreground shadow-sm"
                              : "bg-card hover:bg-muted border-border/70 text-foreground"
                          }`}
                        >
                          <p className="text-xs font-semibold">{lang.label}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{lang.sublabel}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Education Board */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <BookOpen className="w-4 h-4 text-primary" /> Education Board / Curriculum
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {BOARDS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBoard(b)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                            board === b
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card hover:bg-muted border-border/70 text-foreground"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4. Primary Learning Goal */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <Target className="w-4 h-4 text-primary" /> Primary Learning Goal
                    </Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {LEARNING_GOALS.map((goal) => (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => setLearningGoal(goal.id)}
                          className={`p-2.5 rounded-lg text-left border transition-all ${
                            learningGoal === goal.id
                              ? "bg-primary/10 border-primary text-foreground"
                              : "bg-card hover:bg-muted border-border/70 text-foreground"
                          }`}
                        >
                          <p className="text-xs font-semibold">{goal.title}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{goal.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 5. Subjects of Interest */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <Sparkles className="w-4 h-4 text-primary" /> Subjects of Interest (Pick any)
                    </Label>
                    <div className="flex flex-wrap gap-1.5">
                      {STUDENT_SUBJECTS.map((subj) => {
                        const isSelected = selectedStudentSubjects.includes(subj);
                        return (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => toggleStudentSubject(subj)}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all ${
                              isSelected
                                ? "bg-primary/15 text-primary border-primary/40 font-semibold"
                                : "bg-card hover:bg-muted border-border/60 text-muted-foreground"
                            }`}
                          >
                            {isSelected ? "✓ " : "+ "}
                            {subj}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 6. Daily Study Target */}
                  <div>
                    <Label className="flex items-center gap-1.5 text-sm font-semibold mb-2">
                      <Clock className="w-4 h-4 text-primary" /> Daily Learning Goal
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {DAILY_GOALS.map((dg) => (
                        <button
                          key={dg}
                          type="button"
                          onClick={() => setDailyGoal(dg)}
                          className={`py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${
                            dailyGoal === dg
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-card hover:bg-muted border-border/70 text-foreground"
                          }`}
                        >
                          {dg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 7. Research Study Participation */}
                  <div className="flex items-start gap-2.5 p-3 rounded-lg border border-primary/20 bg-primary/5">
                    <Checkbox
                      id="consentResearch"
                      checked={consentResearch}
                      onCheckedChange={setConsentResearch}
                      className="mt-0.5"
                    />
                    <div className="space-y-0.5">
                      <Label htmlFor="consentResearch" className="text-xs font-semibold cursor-pointer">
                        Participate in Anonymous Research Study (Class 9-10 Spatial Learning)
                      </Label>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        Enables 3D vs text baseline tracking & spatial reasoning assessment. No personal identity is ever shared.
                      </p>
                    </div>
                  </div>

                  {/* 8. Teacher Class Code (Optional) */}
                  <div className="space-y-1.5 p-3 rounded-lg border border-border bg-card">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="joinCode" className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                        <School className="w-3.5 h-3.5 text-primary" /> Teacher's Class Code (Optional)
                      </Label>
                      <span className="text-[10px] text-muted-foreground font-mono">6 CHARACTERS</span>
                    </div>
                    <Input
                      id="joinCode"
                      type="text"
                      placeholder="e.g. A3K9XZ"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      className="uppercase font-mono text-xs tracking-wider"
                    />
                    <p className="text-[11px] text-muted-foreground">
                      If your science educator gave you a class join code, enter it here to link your 3D learning progress.
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 gap-2" disabled={isLoading}>
                      {isLoading ? "Setting up account..." : "Complete Setup & Start Learning"}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
