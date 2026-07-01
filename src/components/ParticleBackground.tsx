import { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      alphaChange: number;
    }> = [];

    const initializeParticles = () => {
      particles.length = 0;
      const numParticles = Math.min(Math.floor(width / 15), 80);
      for (let i = 0; i < numParticles; i++) {
        const size = Math.random() * 2.5 + 0.5;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          color: i % 2 === 0 ? 'rgb(56, 189, 248)' : 'rgb(99, 102, 241)', // cyan vs indigo
          alpha: Math.random() * 0.5 + 0.1,
          alphaChange: (Math.random() - 0.5) * 0.005,
        });
      }
    };

    initializeParticles();

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initializeParticles();
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse tracking
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      particles.forEach((p) => {
        p.alpha += p.alphaChange;
        if (p.alpha <= 0.1 || p.alpha >= 0.6) {
          p.alphaChange = -p.alphaChange;
        }

        // Add a very subtle gravitational pull or repellent to mouse
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        let pullX = 0;
        let pullY = 0;

        if (distance < 250) {
          const force = (250 - distance) / 250;
          pullX = (dx / distance) * force * 0.15;
          pullY = (dy / distance) * force * 0.15;
        }

        p.x += p.speedX + pullX;
        p.y += p.speedY + pullY;

        // Wrap around screen edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.05, Math.min(p.alpha, 0.7));
        ctx.fill();
      });

      // Draw light mouse glow
      ctx.beginPath();
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 180);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.globalAlpha = 1;
      ctx.arc(mouseX, mouseY, 180, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="bg-canvas"
      className="fixed inset-0 pt-0 mt-0 w-full h-full pointer-events-none z-0 bg-[#020617]"
    />
  );
}
