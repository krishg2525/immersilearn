import React, { Suspense, Component, useMemo, useEffect, useRef } from "react";
import * as THREE from "three";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Box, Sparkles, AlertCircle, RefreshCw, MapPin, ZoomIn, ZoomOut, RotateCcw, Play, Pause, QrCode, Smartphone } from "lucide-react";
import ARScannerModal from "./ARScannerModal";
import { detectDevice, launchIOSQuickLook, launchAndroidSceneViewer, getAbsoluteAssetUrl } from "@/lib/arCapabilities";
import { useTheme } from "@/hooks/useTheme";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("3D Model Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center w-full h-full min-h-[300px] p-6 text-center bg-slate-100 dark:bg-[#090d16]">
          <div className="max-w-sm space-y-3 bg-card/90 p-6 rounded-2xl border border-border/60 shadow-xl backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-sm text-foreground">Unable to render 3D model</h4>
            <p className="text-xs text-muted-foreground">
              The 3D model could not be loaded on your graphics device.
            </p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function Model({
  modelPath,
  annotations = [],
  activeAnnotation,
  onSelectAnnotation,
  targetSize = 1.40,
  verticalOffset = 0,
  initialRotation = [0, 0, 0],
}) {
  const { scene } = useGLTF(modelPath);

  const clonedScene = useMemo(() => {
    // Use SkeletonUtils to clone skinned meshes properly so bones remain bound
    const s = SkeletonUtils.clone(scene);

    // If model contains an external body mannequin shell (e.g. SkinShort_1 in respiratory system, SkinShort_2 in digestive system),
    // hide it so that the internal organ anatomy (lungs, trachea, bronchi, stomach, intestines) is unobstructed and correctly centered
    s.traverse((obj) => {
      if (
        obj.name === "Object_11" ||
        obj.name === "SkinShort_1" ||
        obj.name === "SkinShort_2" ||
        obj.name === "Object_7" && obj.parent?.name === "SkinShort_2"
      ) {
        obj.visible = false;
      }
    });

    return s;
  }, [scene]);

  useEffect(() => {
    return () => {
      // Clean up cloned hierarchy cleanly on unmount without mutating shared geometry attributes
      clonedScene.clear();
    };
  }, [clonedScene]);

  // Compute exact bounding box from VISIBLE meshes only and auto-normalize scale & center
  const { scale, centerOffset } = useMemo(() => {
    clonedScene.updateMatrixWorld(true);

    const box = new THREE.Box3();
    let hasVisibleMesh = false;
    clonedScene.traverse((o) => {
      if (o.isMesh && o.visible) {
        box.expandByObject(o);
        hasVisibleMesh = true;
      }
    });

    if (!hasVisibleMesh) {
      box.setFromObject(clonedScene);
    }

    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const s = maxDim > 0 ? targetSize / maxDim : 1;

    return {
      scale: s,
      centerOffset: [
        -center.x * s,
        -center.y * s + verticalOffset,
        -center.z * s,
      ],
    };
  }, [clonedScene, targetSize, verticalOffset]);

  return (
    <group rotation={initialRotation}>
      {/* Auto-centered and auto-scaled 3D Model */}
      <group position={centerOffset} scale={scale}>
        <primitive object={clonedScene} />
      </group>

      {/* Spatial Anatomical Landmarks */}
      {annotations.map((ann, i) => {
        const isActive = activeAnnotation === ann.label;
        return (
          <group key={ann.label || i} position={ann.position}>
            <Html distanceFactor={4} position={[0, 0, 0]} center>
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectAnnotation?.(ann);
                }}
                className="cursor-pointer group flex items-center justify-center select-none"
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg transition-transform ${
                    isActive
                      ? "bg-rose-500 text-white scale-125 ring-4 ring-rose-500/30 animate-pulse"
                      : "bg-primary text-primary-foreground hover:scale-110 ring-2 ring-primary/40"
                  }`}
                >
                  {i + 1}
                </div>
                <div
                  className={`absolute left-6 whitespace-nowrap px-2 py-0.5 rounded-md text-[10px] font-semibold backdrop-blur-md transition-all ${
                    isActive
                      ? "bg-rose-500/90 text-white border border-rose-300 shadow-md opacity-100"
                      : "bg-slate-900/80 text-slate-100 border border-slate-700/60 opacity-0 group-hover:opacity-100 pointer-events-none"
                  }`}
                >
                  {ann.label}
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-100/80 dark:bg-[#090d16]/80 backdrop-blur-xs z-10">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-medium text-muted-foreground">Loading 3D interactive model...</p>
      </div>
    </div>
  );
}

export function ComingSoonCard() {
  return (
    <Card className="border-border/50 h-full w-full bg-slate-100 dark:bg-[#090d16]">
      <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 shadow-md">
          <Box className="w-8 h-8 text-primary" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-medium mb-3">
          <Sparkles className="w-3 h-3" />
          Coming Soon
        </div>
        <h3 className="text-lg font-semibold mb-2 text-foreground">3D Experience</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Interactive 3D content for this lesson is currently being prepared.
          Check back soon for an immersive learning experience.
        </p>
      </CardContent>
    </Card>
  );
}

export function ModelError({ onRetry }) {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[300px] p-8 bg-slate-100 dark:bg-[#090d16]">
      <Alert variant="destructive" className="max-w-sm">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to load the 3D model. Please check your connection and try again.
          {onRetry && (
            <button onClick={onRetry} className="block mt-2 text-sm underline cursor-pointer">
              Retry
            </button>
          )}
        </AlertDescription>
      </Alert>
    </div>
  );
}

export function ModelSkeleton() {
  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-100 dark:bg-[#090d16]">
      <div className="space-y-3 text-center">
        <Skeleton className="w-32 h-32 rounded-2xl mx-auto" />
        <Skeleton className="w-40 h-4 mx-auto" />
        <Skeleton className="w-24 h-3 mx-auto" />
      </div>
    </div>
  );
}

export default function InteractiveModelViewer({
  modelPath,
  modelName = "3D Model",
  available = false,
  autoRotate = false,
  resetKey = 0,
  annotations = [],
  className = "",
  onSelectAnnotation,
  targetSize,
  verticalOffset,
  initialRotation,
  viewerConfig,
  arPageUrl,
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [isInteracting, setIsInteracting] = React.useState(false);
  const [activeAnnotation, setActiveAnnotation] = React.useState(null);
  const [isRotating, setIsRotating] = React.useState(autoRotate);
  const [showARScanner, setShowARScanner] = React.useState(false);
  const controlsRef = useRef(null);

  const effectiveTargetSize = viewerConfig?.targetSize ?? targetSize ?? 1.40;
  const effectiveVerticalOffset = viewerConfig?.verticalOffset ?? verticalOffset ?? 0;
  const effectiveInitialRotation = viewerConfig?.initialRotation ?? initialRotation ?? [0, 0, 0];
  const effectiveCameraDistance = viewerConfig?.cameraDistance ?? 2.6;

  useEffect(() => {
    if (available && modelPath) {
      useGLTF.preload(modelPath);
    }
  }, [available, modelPath]);

  const handleSelectAnn = (ann) => {
    const nextLabel = activeAnnotation === ann.label ? null : ann.label;
    setActiveAnnotation(nextLabel);
    onSelectAnnotation?.(ann);

    if (nextLabel && ann.position && controlsRef.current) {
      // Focus camera target toward the anatomical landmark
      controlsRef.current.target.set(ann.position[0] * 0.5, ann.position[1] * 0.5, ann.position[2] * 0.5);
      controlsRef.current.update();
    } else if (!nextLabel && controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
    setActiveAnnotation(null);
  };

  const handleZoomIn = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyIn(1.25);
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyOut(1.25);
      controlsRef.current.update();
    }
  };

  const toggleRotate = () => {
    setIsRotating((prev) => !prev);
  };

  if (!available || !modelPath) {
    return <ComingSoonCard />;
  }

  return (
    <div
      onPointerDown={() => setIsInteracting(true)}
      onPointerUp={() => setIsInteracting(false)}
      onPointerLeave={() => setIsInteracting(false)}
      className={`relative w-full h-full min-h-[250px] bg-muted/20 flex items-center justify-center overflow-hidden transition-colors duration-300 canvas-3d-stage ${
        isInteracting ? "is-dragging" : ""
      } ${className}`}
    >
      {/* 3D Landmarks Bar */}
      {annotations.length > 0 && (
        <div className="absolute top-3 left-3 right-16 z-10 flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <span className="px-2 py-0.5 rounded-md bg-slate-900/80 text-[10px] font-semibold text-slate-300 border border-slate-700/60 backdrop-blur-md flex items-center gap-1">
            <MapPin className="w-3 h-3 text-primary" /> Landmarks:
          </span>
          {annotations.map((ann, i) => {
            const isActive = activeAnnotation === ann.label;
            return (
              <button
                key={ann.label || i}
                type="button"
                onClick={() => handleSelectAnn(ann)}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium border backdrop-blur-md transition-all cursor-pointer ${
                  isActive
                    ? "bg-rose-500 text-white border-rose-400 font-bold shadow-sm"
                    : "bg-slate-900/70 hover:bg-slate-900 text-slate-200 border-slate-700/60"
                }`}
              >
                {i + 1}. {ann.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Floating Camera & Viewport Controls Toolbar */}
      <div className="absolute top-3 right-3 z-10 flex flex-col items-center gap-1.5 pointer-events-auto bg-slate-900/80 p-1 rounded-xl border border-slate-700/60 backdrop-blur-md shadow-lg">
        <button
          type="button"
          onClick={handleZoomIn}
          title="Zoom In"
          aria-label="Zoom In"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          title="Zoom Out"
          aria-label="Zoom Out"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleResetCamera}
          title="Reset Camera View"
          aria-label="Reset Camera View"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-200 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={toggleRotate}
          title={isRotating ? "Pause Auto-Rotate" : "Auto-Rotate"}
          aria-label={isRotating ? "Pause Auto-Rotate" : "Auto-Rotate"}
          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
            isRotating ? "text-primary bg-primary/20" : "text-slate-200 hover:text-white hover:bg-slate-800"
          }`}
        >
          {isRotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => {
            const dev = detectDevice();
            if (dev.isMobile) {
              if (arPageUrl) {
                window.location.href = arPageUrl;
              } else if (dev.isIOS) {
                launchIOSQuickLook(getAbsoluteAssetUrl(modelPath), modelName);
              } else if (dev.isAndroid) {
                launchAndroidSceneViewer(getAbsoluteAssetUrl(modelPath), modelName);
              }
            } else {
              setShowARScanner(true);
            }
          }}
          title="Open AR / QR Scanner"
          aria-label="Open AR / QR Scanner"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 transition-colors cursor-pointer mt-0.5 border-t border-slate-700/60 pt-1"
        >
          <QrCode className="w-4 h-4" />
        </button>
      </div>

      {/* Active Landmark Card */}
      {activeAnnotation && (
        <div className="absolute bottom-3 left-3 right-3 z-10 p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md text-slate-100 flex items-center justify-between pointer-events-auto">
          <div className="space-y-0.5 pr-2">
            <p className="text-xs font-bold text-rose-400 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {activeAnnotation}
            </p>
            <p className="text-[11px] text-slate-300 leading-tight">
              {annotations.find((a) => a.label === activeAnnotation)?.description ||
                "Inspect this anatomical landmark in 3D. Drag to rotate and examine structures."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveAnnotation(null)}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>
      )}

      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Canvas
            key={resetKey}
            camera={{ position: [0, 0, effectiveCameraDistance], fov: 45 }}
            dpr={[1, 1.5]}
            className={`canvas-3d-stage ${isInteracting ? "is-dragging" : ""}`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "block",
              cursor: isInteracting ? "grabbing" : "grab",
            }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "default",
              preserveDrawingBuffer: false,
            }}
          >
            {/* 3-Point Studio Lighting */}
            <ambientLight intensity={isDark ? 1.5 : 1.7} />
            <hemisphereLight intensity={isDark ? 0.7 : 0.8} color="#ffffff" groundColor={isDark ? "#090d16" : "#cbd5e1"} />
            <directionalLight position={[5, 8, 5]} intensity={isDark ? 1.8 : 2.0} />
            <directionalLight position={[-5, -2, -4]} intensity={isDark ? 1.0 : 0.8} color={isDark ? "#93c5fd" : "#94a3b8"} />
            <pointLight position={[0, 4, 3]} intensity={1.0} color="#ffffff" />
            <pointLight position={[0, -3, 2]} intensity={0.5} color="#f43f5e" />

            <Model
              modelPath={modelPath}
              annotations={annotations}
              activeAnnotation={activeAnnotation}
              onSelectAnnotation={handleSelectAnn}
              targetSize={effectiveTargetSize}
              verticalOffset={effectiveVerticalOffset}
              initialRotation={effectiveInitialRotation}
            />

            <OrbitControls
              ref={controlsRef}
              makeDefault
              target={[0, 0, 0]}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              autoRotate={isRotating}
              autoRotateSpeed={1.2}
              minDistance={0.8}
              maxDistance={8}
              onStart={() => setIsInteracting(true)}
              onEnd={() => setIsInteracting(false)}
            />
          </Canvas>
        </Suspense>
      </ErrorBoundary>

      <ARScannerModal
        isOpen={showARScanner}
        onClose={() => setShowARScanner(false)}
        model={{ name: modelName, modelPath }}
        arPageUrl={arPageUrl}
      />
    </div>
  );
}
