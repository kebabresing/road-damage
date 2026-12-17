/**
 * Hardware capability check for WebGL2 Liquid Glass shaders.
 * Falls back cleanly to lightweight CSS glass controls when WebGL2 is unavailable,
 * software-rasterized (major performance caveat), reduced motion/transparency is preferred,
 * or CPU concurrency is constrained.
 */
function detectHardwareGlassSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return false;
    if (typeof navigator !== "undefined" && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2) {
      return false;
    }
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      failIfMajorPerformanceCaveat: true,
    });
    return gl !== null;
  } catch {
    return false;
  }
}

export const SUPPORTS_HARDWARE_GLASS = detectHardwareGlassSupport();
