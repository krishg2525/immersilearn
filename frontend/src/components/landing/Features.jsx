import { CheckCircle2, Box, Smartphone, Users, BrainCircuit } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block mb-2">
            Pedagogical Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Engineered for conceptual depth in Class 9 & 10 Science.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Standard textbooks flatten 3D biological systems and physics laws into 2D illustrations. ImmersiLearn preserves real spatial depth to maximize retention.
          </p>
        </div>

        {/* Feature Row 1: Deep-Dive 3D Visualization (Asymmetric 7 / 5 split) */}
        <div className="border border-border bg-card rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-primary">01 • 3D VISUALIZATION</span>
              <h3 className="text-2xl font-bold text-foreground leading-snug">
                Interactive 360° Anatomical Cross-Sections & Orbital Dissections
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Students can rotate, zoom, and isolate microscopic organelles, cardiac valves, and electrical components with zero lag on any standard classroom Chromebook, laptop, or tablet.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>Zero installation required</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Smooth real-time 3D simulation</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Spatial landmark pin tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Touch & mouse intuitive controls</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-muted/40 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-border flex flex-col justify-center space-y-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
              Sample Landmark Callouts
            </span>
            <div className="space-y-2">
              <div className="p-3 bg-card border border-border rounded text-xs flex items-center justify-between">
                <span className="font-semibold text-foreground">Superior Vena Cava</span>
                <span className="text-[11px] text-muted-foreground">Deoxygenated Blood Inlet</span>
              </div>
              <div className="p-3 bg-card border border-border rounded text-xs flex items-center justify-between">
                <span className="font-semibold text-foreground">Left Ventricle Wall</span>
                <span className="text-[11px] text-muted-foreground">High-Pressure Pumping</span>
              </div>
              <div className="p-3 bg-card border border-border rounded text-xs flex items-center justify-between">
                <span className="font-semibold text-foreground">Bicuspid / Mitral Valve</span>
                <span className="text-[11px] text-muted-foreground">Regurgitation Prevention</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Row 2: Asymmetric 2-Card Row (8 cols AR/VR + 4 cols Educator Hub) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card A (8 cols): Tabletop AR & Headsets */}
          <div className="lg:col-span-8 border border-border bg-card rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-primary">02 • HANDS-ON LEARNING</span>
              <h3 className="text-xl font-bold text-foreground">
                Tabletop Augmented Reality & Virtual Reality Classrooms
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                Place biological organs directly onto a physical desk for true 1:1 scale examination, or step into a virtual reality classroom on any modern smartphone, tablet, or headset.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border text-xs text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground">iPhone & iPad</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Direct AR desk projection</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Android Devices</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Instant camera AR view</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">VR Classrooms</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Immersive headset mode</p>
              </div>
            </div>
          </div>

          {/* Card B (4 cols): Educator Command Hub */}
          <div className="lg:col-span-4 border border-border bg-card rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-primary">03 • TEACHER HUB</span>
              <h3 className="text-xl font-bold text-foreground">
                Batch Diagnostics
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Automated concept mastery bars, student weak-topic identification, and 1-click CSV performance roster downloads.
              </p>
            </div>

            <div className="pt-4 border-t border-border text-xs text-muted-foreground">
              <span className="font-medium text-foreground">NCERT / CBSE Class 9 & 10 Roster Sync</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
