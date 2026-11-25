import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/context/AuthContext";
import { teacherAPI } from "@/lib/api";
import {
  Mail,
  Save,
  Briefcase,
  IdCard,
  Copy,
  RefreshCw,
  School,
  Share2,
} from "lucide-react";

export default function TeacherProfilePage() {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || "Dr. Rajesh Sharma");
  const [institution, setInstitution] = useState(user?.institution || "Delhi Public School, R.K. Puram");
  const [designation, setDesignation] = useState(user?.designation || "Senior Biology & STEM Educator");
  const [department, setDepartment] = useState(user?.department || "Department of Life Sciences");
  const [experience, setExperience] = useState(user?.experience || "12+ Years");
  const [teacherId, setTeacherId] = useState(user?.teacherId || "DPS-BIO-8420");
  const [joinCode, setJoinCode] = useState(user?.join_code || "");
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    teacherAPI
      .getJoinCode()
      .then((res) => {
        if (res?.join_code) {
          setJoinCode(res.join_code);
        }
      })
      .catch(() => {});
  }, []);

  const handleCopyCode = () => {
    if (!joinCode) return;
    navigator.clipboard.writeText(joinCode);
    toast.success(`Class code "${joinCode}" copied to clipboard! Share this with your students.`);
  };

  const handleRegenerateCode = async () => {
    setIsRegenerating(true);
    try {
      const res = await teacherAPI.regenerateJoinCode();
      if (res?.join_code) {
        setJoinCode(res.join_code);
        toast.success(`Generated new class code: ${res.join_code}`);
      }
    } catch {
      toast.error("Failed to regenerate class code");
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      institution,
      designation,
      department,
      experience,
      teacherId,
    });
    toast.success("Educator profile updated successfully!");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Educator Profile & Institution
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your teacher credentials, school affiliation, and teaching subjects
        </p>
      </div>

      {/* Profile Overview Card */}
      <Card className="border-border/60 shadow-sm bg-gradient-to-br from-primary/5 via-card to-card">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <Avatar className="w-20 h-20 border-2 border-primary/30 shadow-md">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              {name.charAt(0) || "T"}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl font-bold text-foreground">{name}</h2>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">
                Verified Educator
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {designation} &bull; <span className="text-foreground">{institution}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-[11px] text-muted-foreground pt-1">
              <span className="flex items-center gap-1">
                <IdCard className="w-3.5 h-3.5 text-primary" /> ID: {teacherId}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-primary" /> Experience: {experience}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-primary" /> {user?.email || "teacher@school.edu"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Classroom Join Code Card */}
      <Card className="border-primary/30 shadow-sm bg-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <School className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-bold text-foreground">Your Classroom Join Code</h3>
                <Badge variant="secondary" className="text-[10px] bg-primary/15 text-primary border-primary/25">
                  Share with Students
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground max-w-lg leading-relaxed">
                Students can enter this 6-character code upon signup or in their profile settings to automatically link to your roster, track assignments, and report 3D lesson analytics.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="px-3.5 py-1.5 rounded-lg border border-primary/40 bg-card font-mono text-base font-extrabold tracking-widest text-primary select-all">
                {joinCode || "------"}
              </div>
              <Button size="sm" variant="outline" onClick={handleCopyCode} className="gap-1.5 text-xs h-9">
                <Copy className="w-3.5 h-3.5" /> Copy
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleRegenerateCode}
                disabled={isRegenerating}
                className="gap-1.5 text-xs h-9 text-muted-foreground hover:text-foreground"
                title="Regenerate code"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Update Profile Information</CardTitle>
          <CardDescription>Keep your institutional and academic details up-to-date</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Full Name</Label>
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Designation / Title</Label>
                <Input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Institution / School Name</Label>
                <Input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Academic Department</Label>
                <Input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Teacher ID / Staff Code</Label>
                <Input
                  type="text"
                  value={teacherId}
                  onChange={(e) => setTeacherId(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Teaching Experience</Label>
                <Input
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button type="submit" className="gap-2 text-xs">
                <Save className="w-4 h-4" /> Save Profile Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
