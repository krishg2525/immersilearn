import { useState, useEffect } from "react";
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
import { getModelById } from "@/data/models";
import QRCodeSVG from "@/components/common/QRCodeSVG";
import MobileARViewer from "@/components/viewer/MobileARViewer";
import {
  detectDevice,
  getAbsoluteAssetUrl,
} from "@/lib/arCapabilities";
import {
  Smartphone,
  ArrowLeft,
  Sparkles,
  QrCode,
  Layers,
  Copy,
  Check,
  ExternalLink,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";

export default function ARPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(courseId);
  const lesson = getLessonById(courseId, lessonId);
  const model = lesson?.modelId ? getModelById(lesson.modelId) : null;

  const [device, setDevice] = useState(() => detectDevice());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDevice(detectDevice());
  }, []);

  const fullUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      toast.success("AR link copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Breadcrumb Navigation */}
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
            <BreadcrumbPage>AR Tabletop Experience</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Lesson
        </Button>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs px-2.5 py-1 gap-1">
            <Sparkles className="w-3 h-3 text-primary" />
            {model?.name || "3D Interactive Model"}
          </Badge>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        {device.isMobile ? (
          /* Mobile Device Mode: Native AR Launch & Viewport */
          <div className="space-y-4">
            <div className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">{model?.name || "3D Model"} in AR</h2>
                <p className="text-xs text-muted-foreground">
                  Tap below to project this 3D anatomical structure onto your table.
                </p>
              </div>
              <Badge className="bg-emerald-600 text-white text-[11px]">
                {device.isIOS ? "iOS Quick Look" : "Android Scene Viewer"}
              </Badge>
            </div>

            <MobileARViewer model={model} annotations={model?.annotations || []} />
          </div>
        ) : (
          /* Desktop / Laptop Mode: Interactive Desktop View + Instant Scanner QR Card */
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left: 3D Preview */}
            <div className="lg:col-span-7 space-y-4">
              <Card className="border-border/60 overflow-hidden bg-card shadow-sm">
                <CardContent className="p-0">
                  <MobileARViewer model={model} annotations={model?.annotations || []} />
                </CardContent>
              </Card>
            </div>

            {/* Right: Desktop Scanner / QR Code Panel */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="border-border/80 bg-card shadow-lg rounded-2xl">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center">
                    <QrCode className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-foreground">Scan with Mobile to View in AR</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Desktop browser detected. Open your phone camera or QR scanner to inspect this model on your study desk.
                    </p>
                  </div>

                  {/* Generated QR Code */}
                  <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-200 inline-block mx-auto">
                    <QRCodeSVG value={fullUrl} size={180} />
                  </div>

                  {/* Copy Link & Action Buttons */}
                  <div className="flex items-center gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyLink}
                      className="flex-1 text-xs gap-1.5 h-9 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? "Copied" : "Copy AR URL"}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => window.open(fullUrl, "_blank")}
                      className="flex-1 text-xs gap-1.5 h-9 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Direct Link
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
