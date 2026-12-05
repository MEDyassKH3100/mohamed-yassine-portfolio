import { useEffect, useRef } from "react";

const FONT_SIZE = 14;
const FRAME_INTERVAL_MS = 50; // ~20 fps is enough for the "matrix rain" effect
const CHARS = ["0", "1"];

/**
 * Decorative binary-rain canvas behind the page.
 * - requestAnimationFrame (throttled) instead of setInterval
 * - pauses when the tab is hidden
 * - resizes with the window
 * - disabled entirely when the user prefers reduced motion
 */
export function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drops: number[] = [];
    let frameId = 0;
    let lastFrame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array(Math.floor(canvas.width / FONT_SIZE)).fill(1);
    };

    const draw = (now: number) => {
      frameId = requestAnimationFrame(draw);
      if (now - lastFrame < FRAME_INTERVAL_MS) return;
      lastFrame = now;

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00ff88";
      ctx.font = `${FONT_SIZE}px monospace`;

      drops.forEach((y, i) => {
        const text = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(text, i * FONT_SIZE, y * FONT_SIZE);
        if (y * FONT_SIZE > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const start = () => {
      if (!frameId && !document.hidden && !reducedMotion.matches) {
        frameId = requestAnimationFrame(draw);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };
    const onVisibilityOrMotionChange = () => {
      if (document.hidden || reducedMotion.matches) stop();
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityOrMotionChange);
    reducedMotion.addEventListener("change", onVisibilityOrMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityOrMotionChange);
      reducedMotion.removeEventListener("change", onVisibilityOrMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-10"
    />
  );
}
