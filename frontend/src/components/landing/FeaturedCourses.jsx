import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import courses from "@/data/courses";
import { getLessonsByCourse } from "@/data/lessons";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { Clock, ArrowRight, BookOpen, Layers, CheckCircle2 } from "lucide-react";

export default function FeaturedCourses() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { progress, isCourseEnrolled } = useProgress();

  const activeCourse = courses.find((c) => c.id === "human-body") || courses[0];
  const upcomingCourses = courses.filter((c) => c.id !== activeCourse.id);
  const activeLessons = getLessonsByCourse(activeCourse.id);

  return (
    <section id="courses" className="py-20 sm:py-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-2">
              Curriculum Registry
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Science Modules Aligned with CBSE
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl leading-relaxed">
              Real 3D interactive laboratories for Class 9 & 10 physics and biology.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("/explore")}
            className="text-xs uppercase tracking-wider font-semibold rounded-md h-9 px-4 border-border hover:bg-muted text-foreground gap-1.5 shrink-0"
          >
            All Modules <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Asymmetric Layout: 8-col Spotlight + 4-col Syllabus Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Spotlight Active Module (8 cols) */}
          <div className="lg:col-span-8 border border-border bg-card rounded-md p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-primary/10 text-primary font-bold text-xs">
                FEATURED 3D LAB • LIVE
              </span>
              <span className="text-muted-foreground font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activeCourse.duration}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                {activeCourse.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {activeCourse.description}
              </p>
            </div>

            {/* Lesson Breakdown Chips */}
            <div className="space-y-2 pt-4 border-t border-border">
              <span className="text-xs font-semibold text-foreground block">
                Interactive Syllabus Breakdown ({activeLessons.length} Modules):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                {activeLessons.slice(0, 4).map((l, i) => (
                  <div key={l.id} className="flex items-center gap-2 p-2 bg-muted/40 rounded border border-border/60">
                    <span className="font-medium text-foreground truncate">{i + 1}. {l.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
              <Button
                onClick={() => navigate(`/course/${activeCourse.id}`)}
                className="w-full sm:w-auto h-10 px-6 text-xs uppercase tracking-wider font-semibold rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shadow-none gap-2 cursor-pointer"
              >
                Launch 3D Laboratory <ArrowRight className="w-3.5 h-3.5" />
              </Button>
              <span className="text-xs text-muted-foreground">
                Includes 360° Dissection, Spatial Pins & Formative Quiz
              </span>
            </div>
          </div>

          {/* Upcoming Curriculum Queue (4 cols) */}
          <div className="lg:col-span-4 border border-border bg-card rounded-md p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border text-xs">
              <span className="font-bold text-foreground uppercase tracking-wider">
                Upcoming Modules
              </span>
              <span className="text-muted-foreground text-[11px]">Class 9 & 10</span>
            </div>

            <div className="space-y-3">
              {upcomingCourses.slice(0, 4).map((course) => (
                <div
                  key={course.id}
                  onClick={() => navigate(`/course/${course.id}`)}
                  className="p-3.5 rounded border border-border/80 bg-muted/20 hover:bg-muted/50 hover:border-foreground/20 transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-foreground uppercase tracking-wider">
                      {course.subject} • Class {course.classLevel || "9-10"}
                    </span>
                    <span className="text-muted-foreground font-mono">Coming Soon</span>
                  </div>
                  <h4 className="font-semibold text-xs text-foreground">
                    {course.title}
                  </h4>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                    {course.description}
                  </p>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/explore")}
              className="w-full text-xs font-semibold rounded-md h-8 border-border hover:bg-muted text-foreground cursor-pointer"
            >
              View Full Curriculum Directory
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
