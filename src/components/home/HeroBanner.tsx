import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
interface HeroBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  onCtaClick?: () => void;
}

export default function HeroBanner({
  title = "Welcome to API HUB",
  subtitle = "Discover and connect with a wide range of APIs",
  ctaText = "Explore APIs",
  ctaLink = "/marketplace",
  onCtaClick,
}: HeroBannerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas to full screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Aurora animation parameters
    const particles: {
      x: number;
      y: number;
      radius: number;
      speed: number;
      alpha: number;
      direction: number;
    }[] = [];

    const particleCount = 50;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speed: Math.random() * 0.5 + 0.1,
        alpha: Math.random() * 0.5 + 0.1,
        direction: Math.random() * Math.PI * 2,
      });
    }

    // Animation function
    const animate = () => {
      // Clear canvas with semi-transparent black to create trail effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach((particle) => {
        // Move particle
        particle.x += Math.cos(particle.direction) * particle.speed;
        particle.y += Math.sin(particle.direction) * particle.speed;

        // Change direction slightly for flowing effect
        particle.direction += (Math.random() - 0.5) * 0.05;

        // Reset if out of bounds
        if (
          particle.x < 0 ||
          particle.x > canvas.width ||
          particle.y < 0 ||
          particle.y > canvas.height
        ) {
          particle.x = Math.random() * canvas.width;
          particle.y = Math.random() * canvas.height;
          particle.direction = Math.random() * Math.PI * 2;
        }

        // Draw particle
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 2
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${particle.alpha})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = gradient;
        ctx.arc(particle.x, particle.y, particle.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Connect nearby particles with lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${
              0.1 * (1 - distance / 100)
            })`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="bg-black h-screen w-full overflow-hidden relative">
      {/* Aurora animation canvas */}
      <canvas ref={canvasRef} className="h-full w-full absolute left-0 top-0" />

      {/* Content overlay */}
      <div className="flex flex-col h-full justify-center p-4 text-white w-full items-center relative z-10">
        <div className="text-center max-w-3xl space-y-6">
          <h1 className="text-4xl font-bold md:text-6xl sm:text-5xl tracking-tight">
            {title}
          </h1>
          <p className="text-gray-300 text-xl md:text-2xl">{subtitle}</p>
          <div className="mt-8">
            <Link to={ctaLink}>
              <Button
                onClick={onCtaClick}
                className="bg-white text-black text-lg hover:bg-gray-200 px-8 py-6"
              >
                {ctaText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
