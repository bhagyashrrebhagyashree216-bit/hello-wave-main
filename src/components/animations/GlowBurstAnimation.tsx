import { useEffect, useRef } from "react";

export const GlowBurstAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const rings = [
      { delay: 0, color: "262, 83%, 58%" },
      { delay: 200, color: "340, 82%, 52%" },
      { delay: 400, color: "160, 84%, 39%" },
      { delay: 600, color: "45, 93%, 58%" },
    ];

    let frame: number;
    const startTime = Date.now();
    const duration = 2500;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      rings.forEach((ring) => {
        const t = Math.max(0, elapsed - ring.delay);
        if (t <= 0) return;
        const progress = Math.min(t / 1500, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = eased * Math.max(canvas.width, canvas.height) * 0.6;
        const opacity = Math.max(0, 1 - progress);

        // Glow circle
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        gradient.addColorStop(0, `hsla(${ring.color}, ${opacity * 0.3})`);
        gradient.addColorStop(0.7, `hsla(${ring.color}, ${opacity * 0.1})`);
        gradient.addColorStop(1, `hsla(${ring.color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Ring
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${ring.color}, ${opacity * 0.6})`;
        ctx.lineWidth = Math.max(1, 6 * (1 - progress));
        ctx.stroke();
      });

      // Center flash
      if (elapsed < 400) {
        const flashOpacity = Math.max(0, 1 - elapsed / 400);
        const flashGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150);
        flashGradient.addColorStop(0, `hsla(0, 0%, 100%, ${flashOpacity * 0.8})`);
        flashGradient.addColorStop(1, `hsla(0, 0%, 100%, 0)`);
        ctx.fillStyle = flashGradient;
        ctx.fillRect(cx - 150, cy - 150, 300, 300);
      }

      if (elapsed < duration) {
        frame = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onComplete();
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="glow-burst-canvas"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
