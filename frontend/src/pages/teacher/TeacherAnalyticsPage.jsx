import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CONCEPT_MASTERY_DATA, STUDENT_ROSTER } from "@/data/teacherData";
import {
  Award,
  AlertTriangle,
  Smartphone,
  Glasses,
  Box,
  Sparkles,
  RotateCcw,
} from "lucide-react";

export default function TeacherAnalyticsPage() {
  const atRiskStudents = STUDENT_ROSTER.filter((s) => s.status === "Needs Support" || s.status === "At Risk");

  const handleTriggerRevision = (conceptName) => {
    toast.success(`Generated automated 3D revision drill for "${conceptName}" and notified struggling students!`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Class Performance & Concept Diagnostics
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pinpoint spatial learning bottlenecks and analyze 3D concept mastery across all batches
        </p>
      </div>

      {/* Top Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/60 bg-gradient-to-br from-emerald-500/10 via-card to-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-600">Top Mastered Concept</span>
              <Award className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Cardiac Chambers & Aorta</h3>
            <p className="text-xs text-muted-foreground">
              94% of students correctly identified left ventricle and systemic flow in 3D
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-amber-500/10 via-card to-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-600">Revision Recommended</span>
              <AlertTriangle className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Series vs Parallel Circuits</h3>
            <p className="text-xs text-muted-foreground">
              71% mastery. Students confused voltage division across parallel branches
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-purple-500/10 via-card to-card">
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-purple-600">Spatial Retention Impact</span>
              <Sparkles className="w-5 h-5 text-purple-500" />
            </div>
            <h3 className="text-lg font-bold text-foreground">+38% Higher Quiz Recall</h3>
            <p className="text-xs text-muted-foreground">
              Students who used 3D Heart model scored 38% higher than 2D textbook baseline
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Concept Mastery Breakdown & At-Risk Alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Detailed Topic Diagnostics */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Concept Mastery Diagnostics</CardTitle>
              <CardDescription>Visualized breakdown of student comprehension per module</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {CONCEPT_MASTERY_DATA.map((item) => (
                <div
                  key={item.concept}
                  className="p-3.5 rounded-xl bg-card border border-border/60 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{item.concept}</span>
                        <Badge variant="secondary" className="text-[10px]">{item.category}</Badge>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {item.studentsMastered} of {item.total} students achieved &ge;80% in 3D assessment
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-primary">{item.mastery}%</span>
                      {item.status === "Needs Revision" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleTriggerRevision(item.concept)}
                          className="h-7 text-[11px] gap-1 text-amber-600 border-amber-500/30"
                        >
                          <RotateCcw className="w-3 h-3" /> Assign Drill
                        </Button>
                      )}
                    </div>
                  </div>
                  <Progress
                    value={item.mastery}
                    className="h-2"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Modality & Technology Engagement */}
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Learning Modality Distribution</CardTitle>
              <CardDescription>How students are interacting with spatial curriculum</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <Box className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-lg font-bold text-foreground">64%</p>
                <p className="text-xs font-semibold text-foreground">Web 3D Viewer</p>
                <p className="text-[10px] text-muted-foreground">Interactive manipulation on desktop/laptops</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <Smartphone className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-foreground">26%</p>
                <p className="text-xs font-semibold text-foreground">AR Mobile Mode</p>
                <p className="text-[10px] text-muted-foreground">Tabletop camera projection on iOS & Android</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                <Glasses className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-foreground">10%</p>
                <p className="text-xs font-semibold text-foreground">VR Headset Mode</p>
                <p className="text-[10px] text-muted-foreground">Full spatial immersion with Meta Quest & Vision Pro</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: At Risk Students & Direct Interventions */}
        <div className="space-y-6">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Intervention Required
              </CardTitle>
              <CardDescription>Students needing 1-on-1 visual support</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {atRiskStudents.map((std) => (
                <div
                  key={std.id}
                  className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">{std.name}</span>
                    <Badge variant="outline" className="text-[10px] text-destructive border-destructive/30">
                      {std.avgQuizScore}% Avg
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{std.batchName} &bull; {std.email}</p>
                  {std.weakTopics.length > 0 && (
                    <p className="text-[11px] text-foreground">
                      <span className="font-semibold text-destructive">Struggles with:</span> {std.weakTopics.join(", ")}
                    </p>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast.success(`Personalized 3D walkthrough assigned to ${std.name}!`)}
                    className="w-full text-xs h-7 gap-1 mt-1"
                  >
                    Assign 3D Remedy Drill
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Batch Comparison Summary */}
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Batch Comparison</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/40">
                <span className="font-medium">Class 10-A (Science)</span>
                <span className="font-bold text-primary">89% Avg</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/40">
                <span className="font-medium">Class 10-B (Science)</span>
                <span className="font-bold text-foreground">82% Avg</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-muted/40">
                <span className="font-medium">NEET Biology Foundation</span>
                <span className="font-bold text-emerald-500">92% Avg</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
