import React, { useRef, useEffect, useState } from "react";

/**
 * Animated Background Component
 * Creates a futuristic animated mesh background with particles and gradients
 */
const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Particle system
    const particles: Particle[] = [];
    const particleCount = 100;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      life: number;
      maxLife: number;
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 2 + 1,
        life: Math.random() * 100,
        maxLife: 100 + Math.random() * 50,
      });
    }

    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      time += 0.01;

      // Clear canvas with fade effect
      ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw animated gradient mesh
      const gridSize = 100;
      ctx.strokeStyle = `rgba(0, 200, 255, ${0.1 + Math.sin(time) * 0.05})`;
      ctx.lineWidth = 1;

      for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          const offset = Math.sin(time + (x + y) * 0.001) * 20;

          ctx.beginPath();
          ctx.arc(
            x + offset,
            y + offset,
            3 + Math.sin(time + x + y) * 2,
            0,
            Math.PI * 2
          );
          ctx.stroke();

          // Draw connecting lines
          if (x + gridSize < canvas.width) {
            ctx.beginPath();
            ctx.moveTo(x + offset, y + offset);
            ctx.lineTo(x + gridSize + offset, y + offset);
            ctx.stroke();
          }
          if (y + gridSize < canvas.height) {
            ctx.beginPath();
            ctx.moveTo(x + offset, y + offset);
            ctx.lineTo(x + offset, y + gridSize + offset);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        const opacity = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fillStyle = `rgba(0, 200, 255, ${opacity * 0.6})`;
        ctx.beginPath();
        ctx.arc(
          p.x + mousePosition.x * 0.05,
          p.y + mousePosition.y * 0.05,
          p.radius,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Reset particle when life ends
        if (p.life > p.maxLife) {
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
          p.life = 0;
        }
      }

      // Draw animated orbs
      const orbCount = 3;
      for (let i = 0; i < orbCount; i++) {
        const orb = {
          x: Math.sin(time * 0.5 + i) * canvas.width * 0.3 + canvas.width * 0.5,
          y:
            Math.cos(time * 0.3 + i) * canvas.height * 0.3 +
            canvas.height * 0.5,
          size: 30 + Math.sin(time + i) * 10,
        };

        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.size
        );
        gradient.addColorStop(
          0,
          `rgba(0, 200, 255, ${0.4 + Math.sin(time + i) * 0.2})`
        );
        gradient.addColorStop(1, "rgba(0, 200, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(
          orb.x - orb.size,
          orb.y - orb.size,
          orb.size * 2,
          orb.size * 2
        );
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1a2d4d 50%, #0f2848 100%)",
      }}
    />
  );
};

export default AnimatedBackground;
