import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import InteractiveModelViewer from "@/components/viewer/InteractiveModelViewer";
import {
  ArrowRight,
  Box,
  Layers,
  Play,
  RotateCw,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-muted-foreground block">
                Class 9 & 10 Science Curriculum • CBSE
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] text-foreground font-extrabold tracking-tight leading-[1.12]">
                Spatial science learning built for deep understanding.
              </h1>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-normal">
              Replace flat 2D textbook diagrams with anatomical dissections and interactive 3D simulations. Engineered to make complex biological and physical systems intuitive.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => navigate("/signup")}
                className="h-11 px-6 text-xs uppercase tracking-wider font-semibold rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shadow-none gap-2 cursor-pointer"
              >
                Start Exploring Free
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/explore")}
                className="h-11 px-6 text-xs uppercase tracking-wider font-semibold rounded-md border-border hover:bg-muted text-foreground gap-2 cursor-pointer"
              >
                Browse Science Modules
              </Button>
            </div>

            {/* Curriculum Proof Points */}
            <div className="pt-6 border-t border-border/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>NCERT Aligned</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Zero Installation</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Tabletop AR & VR</span>
              </div>
            </div>
          </div>

          {/* Right Product 3D Viewer Workbench (5 cols) */}
          <div className="lg:col-span-5">
            <div className="border border-border bg-card rounded-md overflow-hidden shadow-xs">
              {/* Product Frame Top Bar */}
              <div className="h-10 px-4 border-b border-border bg-muted/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <span>Human Heart Anatomy (3D Lab)</span>
                </div>
                <span className="text-[11px] text-muted-foreground">Class 10 Biology</span>
              </div>

              {/* 3D Canvas Stage */}
              <div className="relative h-80 sm:h-96 bg-muted/20">
                <InteractiveModelViewer
                  modelPath="/models/human-heart.glb"
                  available={true}
                  autoRotate={true}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="text-[11px] text-muted-foreground bg-background/90 border border-border px-2.5 py-1 rounded">
                    Click & drag to inspect
                  </span>
                </div>
              </div>

              {/* Workbench Footer Info */}
              <div className="p-4 border-t border-border bg-card space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Spatial Landmarks:</span>
                  <span className="text-muted-foreground text-[11px]">8 Interactive Lessons</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Aorta", "Left Ventricle", "Bicuspid Valve", "Right Atrium"].map((pin) => (
                    <span
                      key={pin}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-muted border border-border text-foreground"
                    >
                      {pin}
                    </span>
                  ))}
                </div>
                <Button
                  size="sm"
                  onClick={() => navigate("/lesson/human-body/hb-1")}
                  className="w-full text-xs font-semibold rounded-md h-8 bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/60 shadow-none gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Launch Interactive Lesson
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
