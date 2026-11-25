import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getCourseById } from "@/data/courses";
import { getLessonById } from "@/data/lessons";
import {
  Glasses,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export default function VRPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(courseId);
  const lesson = getLessonById(courseId, lessonId);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/explore" />}>Courses</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to={`/course/${courseId}`} />}>{course?.title || "Course"}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {lesson && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link to={`/lesson/${courseId}/${lessonId}`} />}>{lesson.title}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage>VR Experience</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Lesson
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="border-border/50">
          <CardContent className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6">
              <Glasses className="w-10 h-10 text-primary" />
            </div>
            <Badge variant="outline" className="gap-1.5 mb-4 px-3 py-1">
              <Sparkles className="w-3 h-3" />
              Coming Soon
            </Badge>
            <h2 className="text-2xl font-bold mb-2">VR Experience</h2>
            <p className="text-muted-foreground max-w-md mb-6 leading-relaxed">
              The virtual reality spatial laboratory experience is currently in development for compatible VR headsets.
            </p>
            <div className="space-y-2 text-left max-w-sm">
              <h3 className="text-sm font-semibold">What you'll experience:</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  Full 360° immersive environments
                </li>
                <li className="flex items-center gap-2">
                  Interactive hotspots and guided tours
                </li>
                <li className="flex items-center gap-2">
                  Hand tracking for natural interaction
                </li>
                <li className="flex items-center gap-2">
                  Compatible with Meta Quest, Apple Vision Pro
                </li>
              </ul>
            </div>
            <div className="flex gap-3 mt-8">
              <Button onClick={() => navigate(-1)} className="rounded-xl">
                Return to Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
