import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ARVRSection() {
  const navigate = useNavigate();

  return (
    <section id="ar-vr" className="py-20 sm:py-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-2">
            Spatial Modalities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Augmented & Virtual Reality Ready
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Transition seamlessly from standard desktop 3D controls to physical tabletop projection or immersive headset environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Augmented Reality Card */}
          <div className="border border-border bg-card rounded-md p-6 sm:p-8 flex flex-col justify-between hover:border-foreground/30 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                  Tabletop Projection
                </span>
                <span className="text-[11px] text-muted-foreground">iOS & Android</span>
              </div>

              <div>
                <h3 className="font-semibold text-xl text-foreground mb-2">
                  Augmented Reality (AR)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Project accurate 3D biological cross-sections directly onto student study desks using your phone or tablet camera.
                </p>
              </div>

              <div className="space-y-2 pt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span>Compatible with iPhone, iPad & Android devices</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>One-tap physical desk projection</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Interactive spatial landmark pins in real scale</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/explore")}
                className="w-full text-xs uppercase tracking-wider font-semibold rounded-md h-9 border-border hover:bg-muted text-foreground gap-1.5 cursor-pointer"
              >
                Explore AR Modules <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* Virtual Reality Card */}
          <div className="border border-border bg-card rounded-md p-6 sm:p-8 flex flex-col justify-between hover:border-foreground/30 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                  Spatial Classroom
                </span>
                <span className="text-[11px] text-muted-foreground">VR Headsets</span>
              </div>

              <div>
                <h3 className="font-semibold text-xl text-foreground mb-2">
                  Virtual Reality (VR)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Immerse students in high-fidelity spatial classrooms for distraction-free inspections of anatomical chambers and physical experiments.
                </p>
              </div>

              <div className="space-y-2 pt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span>Compatible with Meta Quest & modern VR headsets</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Immersive 360° virtual laboratory environment</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Interactive 3D model rotation and dissection pins</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/explore")}
                className="w-full text-xs uppercase tracking-wider font-semibold rounded-md h-9 border-border hover:bg-muted text-foreground gap-1.5"
              >
                Explore VR Modules <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
