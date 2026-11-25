import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Smartphone,
  Sparkles,
  Maximize2,
  RefreshCw,
  Compass,
  Layers,
  ExternalLink,
  ChevronRight,
  Info,
  CheckCircle2,
} from "lucide-react";
import {
  detectDevice,
  launchIOSQuickLook,
  launchAndroidSceneViewer,
  getSceneViewerIntentUrl,
  checkWebXRArSupport,
  getAbsoluteAssetUrl,
} from "@/lib/arCapabilities";

/**
 * Loads the @google/model-viewer script asynchronously if not already present
 */
function loadModelViewerScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (customElements.get("model-viewer")) return Promise.resolve();

  return new Promise((resolve, reject) => {
    // Check if script tag already exists
    const existing = document.querySelector('script[src*="model-viewer"]');
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
    script.crossOrigin = "anonymous";
    script.onload = () => resolve();
    script.onerror = () => {
      // Fallback unpkg if Google CDN fails
      const fallback = document.createElement("script");
      fallback.type = "module";
      fallback.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      fallback.onload = () => resolve();
      fallback.onerror = (e) => reject(e);
      document.head.appendChild(fallback);
    };
    document.head.appendChild(script);
  });
}

export default function MobileARViewer({
  model,
  annotations = [],
  className = "",
}) {
  const modelViewerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [device, setDevice] = useState(() => detectDevice());
  const [webXrSupported, setWebXrSupported] = useState(false);
  const [activeAnnotation, setActiveAnnotation] = useState(null);
  const [arStatus, setArStatus] = useState("ready"); // 'ready' | 'launching' | 'failed'

  const absoluteModelUrl = model?.modelPath ? getAbsoluteAssetUrl(model.modelPath) : "";
  const usdzUrl = model?.usdzPath ? getAbsoluteAssetUrl(model.usdzPath) : absoluteModelUrl.replace(/\.glb$/i, ".usdz");

  useEffect(() => {
    setDevice(detectDevice());
    checkWebXRArSupport().then(setWebXrSupported);

    let active = true;
    loadModelViewerScript()
      .then(() => {
        if (active) setIsLoaded(true);
      })
      .catch((err) => {
        console.warn("Could not load @google/model-viewer script, using native fallbacks", err);
      });

    return () => {
      active = false;
    };
  }, []);

  /**
   * Primary Action: triggers the top available AR modality following the strict hierarchy:
   * 1. Quick Look (iOS)
   * 2. Scene Viewer (Android)
   * 3. WebXR (Browser / Headset)
   */
  const handleLaunchPrimaryAR = async () => {
    setArStatus("launching");

    // 1. Quick Look on iOS
    if (device.isIOS) {
      if (modelViewerRef.current && modelViewerRef.current.canActivateAR) {
        modelViewerRef.current.activateAR();
        setArStatus("ready");
        return;
      }
      launchIOSQuickLook(absoluteModelUrl, model?.name || "3D Model");
      setArStatus("ready");
      return;
    }

    // 2. Google Scene Viewer on Android
    if (device.isAndroid) {
      if (modelViewerRef.current && modelViewerRef.current.canActivateAR) {
        modelViewerRef.current.activateAR();
        setArStatus("ready");
        return;
      }
      launchAndroidSceneViewer(absoluteModelUrl, model?.name || "3D Model");
      setArStatus("ready");
      return;
    }

    // 3. WebXR session on other devices / compatible browsers
    if (modelViewerRef.current && modelViewerRef.current.canActivateAR) {
      try {
        await modelViewerRef.current.activateAR();
        setArStatus("ready");
        return;
      } catch (err) {
        console.warn("WebXR activateAR failed:", err);
      }
    }

    // If on Android fallback intent
    if (device.isAndroid) {
      launchAndroidSceneViewer(absoluteModelUrl, model?.name || "3D Model");
    } else {
      // General fallback via model-viewer
      if (modelViewerRef.current) {
        modelViewerRef.current.activateAR();
      }
    }
    setArStatus("ready");
  };

  const handleLaunchQuickLook = () => {
    launchIOSQuickLook(absoluteModelUrl, model?.name || "3D Model");
  };

  const handleLaunchSceneViewer = () => {
    launchAndroidSceneViewer(absoluteModelUrl, model?.name || "3D Model");
  };

  return (
    <div className={`relative w-full flex flex-col items-center ${className}`}>
      {/* 3D WebGL / WebXR Surface Viewer */}
      <div className="relative w-full h-[450px] sm:h-[520px] rounded-2xl overflow-hidden bg-slate-950 border border-border/60 shadow-xl">
        {isLoaded ? (
          <model-viewer
            ref={modelViewerRef}
            src={absoluteModelUrl}
            ios-src={usdzUrl}
            alt={model?.name || "Interactive 3D model"}
            ar
            ar-modes="quick-look scene-viewer webxr"
            ar-scale="auto"
            camera-controls
            touch-action="pan-y"
            auto-rotate
            rotation-per-second="25deg"
            shadow-intensity="1.5"
            shadow-softness="0.8"
            exposure="1.0"
            style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
          >
            {/* Custom AR Button inside model-viewer */}
            <button
              slot="ar-button"
              className="absolute top-4 left-4 z-20 px-4 py-2 bg-primary text-primary-foreground font-semibold text-xs rounded-xl shadow-lg flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Place in your room (AR)
            </button>

            {/* Anatomical Landmark Hotspots in model-viewer */}
            {annotations.map((ann, idx) => (
              <button
                key={ann.label || idx}
                slot={`hotspot-${idx}`}
                data-position={ann.position ? `${ann.position[0]} ${ann.position[1]} ${ann.position[2]}` : "0 0 0"}
                data-normal="0 1 0"
                onClick={() => setActiveAnnotation(activeAnnotation === ann.label ? null : ann.label)}
                className="w-6 h-6 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shadow-md border-2 border-white cursor-pointer active:scale-125 transition-transform"
              >
                {idx + 1}
              </button>
            ))}
          </model-viewer>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-xs">Initializing 3D Spatial Engine...</p>
          </div>
        )}

        {/* Selected Landmark Floating Pill */}
        {activeAnnotation && (
          <div className="absolute bottom-4 left-4 right-4 z-20 bg-slate-900/90 border border-slate-700/80 p-3 rounded-xl backdrop-blur-md text-white text-xs flex items-center justify-between shadow-xl">
            <div>
              <p className="font-bold text-rose-400">{activeAnnotation}</p>
              <p className="text-[11px] text-slate-300">
                {annotations.find((a) => a.label === activeAnnotation)?.description || "Inspect anatomical features."}
              </p>
            </div>
            <button
              onClick={() => setActiveAnnotation(null)}
              className="px-2 py-1 text-slate-400 hover:text-white text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* AR Launch Command Bar (Shown on Mobile) */}
      {device.isMobile && (
        <div className="w-full mt-4">
          <Button
            size="lg"
            onClick={handleLaunchPrimaryAR}
            className="w-full h-12 text-sm font-bold bg-gradient-to-r from-emerald-600 to-primary hover:from-emerald-500 hover:to-primary/90 text-white rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Smartphone className="w-5 h-5" /> Launch Tabletop AR
          </Button>
        </div>
      )}
    </div>
  );
}

