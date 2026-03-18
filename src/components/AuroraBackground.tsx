import { useEffect, useRef } from "react";

const AuroraBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      time += 0.002;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Aurora bands in shades of purple
      const bands = [
        { color: "153, 79, 227", y: 0.2, amplitude: 80, speed: 1 },    // Primary Purple
        { color: "181, 23, 158", y: 0.35, amplitude: 60, speed: 0.7 },   // Magenta Purple
        { color: "114, 9, 183", y: 0.5, amplitude: 100, speed: 1.3 },   // Deep Purple
        { color: "72, 149, 239", y: 0.65, amplitude: 50, speed: 0.9 },   // Soft Blue-Purple
      ];

      bands.forEach((band) => {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0, `rgba(${band.color}, 0)`);
        gradient.addColorStop(0.3, `rgba(${band.color}, 0.04)`);
        gradient.addColorStop(0.5, `rgba(${band.color}, 0.07)`);
        gradient.addColorStop(0.7, `rgba(${band.color}, 0.04)`);
        gradient.addColorStop(1, `rgba(${band.color}, 0)`);

        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 4) {
          const baseY = canvas.height * band.y;
          const wave = Math.sin(x * 0.003 + time * band.speed) * band.amplitude;
          const wave2 = Math.cos(x * 0.005 + time * band.speed * 0.5) * band.amplitude * 0.5;
          ctx.lineTo(x, baseY + wave + wave2);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Grid overlay
      ctx.strokeStyle = `rgba(153, 79, 227, ${0.03 + Math.sin(time) * 0.01})`;
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(153, 79, 227, ${p.alpha * (0.5 + Math.sin(time * 2 + p.x * 0.01) * 0.5)})`;
        ctx.fill();
      });

      // Draw connections between nearby particles
      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(114, 9, 183, ${(1 - dist / 120) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default AuroraBackground;
