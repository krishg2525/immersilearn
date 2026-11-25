/**
 * AR Platform Detection & Capability Utilities
 * Priority hierarchy:
 * 1. Apple Quick Look (.usdz / native AR on iOS Safari)
 * 2. Scene Viewer (Android Google Play Services for AR / intent scheme)
 * 3. WebXR (navigator.xr 'immersive-ar' session on supported devices)
 */

export function detectDevice() {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return {
      isMobile: false,
      isIOS: false,
      isAndroid: false,
      isDesktop: true,
      hasWebXR: false,
    };
  }

  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isMobile = isIOS || isAndroid || /Mobi|Tablet|iPad|Android/i.test(ua);

  return {
    isMobile,
    isIOS,
    isAndroid,
    isDesktop: !isMobile,
    hasWebXR: typeof navigator.xr !== "undefined",
  };
}

/**
 * Checks if WebXR immersive-ar session is supported on the current device
 */
export async function checkWebXRArSupport() {
  if (typeof navigator === "undefined" || !navigator.xr) {
    return false;
  }
  try {
    return await navigator.xr.isSessionSupported("immersive-ar");
  } catch {
    return false;
  }
}

/**
 * Resolves the absolute URL for an asset
 */
export function getAbsoluteAssetUrl(relativeOrAbsPath) {
  if (typeof window === "undefined") return relativeOrAbsPath;
  try {
    const url = new URL(relativeOrAbsPath, window.location.origin);
    return url.href;
  } catch {
    return relativeOrAbsPath;
  }
}

/**
 * Triggers iOS Quick Look for an AR model (.usdz or .glb with fallback)
 */
export function launchIOSQuickLook(modelUrl, title = "3D Model") {
  // If a .usdz version is available or standard fallback
  const usdzUrl = modelUrl.replace(/\.glb$/i, ".usdz");
  const anchor = document.createElement("a");
  anchor.setAttribute("rel", "ar");
  anchor.setAttribute("href", usdzUrl);
  
  // Quick Look iOS banner metadata
  const img = document.createElement("img");
  img.src = "/favicon.svg";
  anchor.appendChild(img);
  
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/**
 * Generates an Android Scene Viewer intent URL
 */
export function getSceneViewerIntentUrl(modelGlbUrl, title = "ImmersiLearn 3D AR") {
  const absoluteModelUrl = getAbsoluteAssetUrl(modelGlbUrl);
  const fallbackUrl = encodeURIComponent(window.location.href);
  const encodedModelUrl = encodeURIComponent(absoluteModelUrl);
  const encodedTitle = encodeURIComponent(title);

  // Android intent for com.google.android.googlequicksearchbox.ar or sceneviewer
  return `intent://arvr.google.com/scene-viewer/1.0?file=${encodedModelUrl}&mode=ar_preferred&title=${encodedTitle}&resizable=true#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=${fallbackUrl};end;`;
}

/**
 * Launches Android Scene Viewer directly
 */
export function launchAndroidSceneViewer(modelGlbUrl, title = "3D AR Model") {
  const intentUrl = getSceneViewerIntentUrl(modelGlbUrl, title);
  window.location.href = intentUrl;
}

/**
 * Determines primary AR method following requested hierarchy:
 * 1. Apple Quick Look
 * 2. Scene Viewer
 * 3. WebXR
 */
export async function getBestArMethod() {
  const device = detectDevice();

  if (device.isIOS) {
    return {
      method: "quick-look",
      name: "Apple Quick Look",
      description: "Native iOS Augmented Reality on desk surface",
    };
  }

  if (device.isAndroid) {
    return {
      method: "scene-viewer",
      name: "Google Scene Viewer",
      description: "Interactive AR surface projection powered by ARCore",
    };
  }

  const supportsWebXR = await checkWebXRArSupport();
  if (supportsWebXR) {
    return {
      method: "webxr",
      name: "WebXR AR",
      description: "Direct browser-based Augmented Reality session",
    };
  }

  return {
    method: "desktop-qr",
    name: "Desktop Mode",
    description: "Desktop browser detected — scan QR code using your phone camera to launch AR",
  };
}

