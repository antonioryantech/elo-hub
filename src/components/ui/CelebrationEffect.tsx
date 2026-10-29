import React, { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

export type CelebrationGameVariant = 'quiz' | 'entre-linhas' | 'triagem' | 'gold';

export interface CelebrationEffectProps {
  gameVariant?: CelebrationGameVariant;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'confetti' | 'star' | 'circle';
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
}

const PALETTES: Record<CelebrationGameVariant, string[]> = {
  quiz: ['#FFC800', '#58CC02', '#F59E0B', '#4ADE80', '#FEF08A', '#FFFBEB'],
  'entre-linhas': ['#FFC800', '#CE82FF', '#F59E0B', '#C084FC', '#F3E8FF', '#FFFBEB'],
  triagem: ['#FFC800', '#1CB0F6', '#F59E0B', '#38BDF8', '#E0F2FE', '#FFFBEB'],
  gold: ['#FFC800', '#F59E0B', '#D97706', '#FDE047', '#FEF3C7', '#FFFBEB'],
};

export const CelebrationEffect: React.FC<CelebrationEffectProps> = ({
  gameVariant = 'quiz',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Respeita a preferência de redução de movimento do usuário
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let startTime: number | null = null;
    const totalDuration = 3600; // 3.6 segundos de celebração suave

    // Ajuste de DPI da tela (Retina display)
    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(rect.width * dpr, 300);
      canvas.height = Math.max(rect.height * dpr, 300);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    updateSize();

    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 360;
    const height = rect.height || 420;

    // Ponto de origem do disparo: centro da região do selo
    const originX = width / 2;
    const originY = Math.min(height * 0.28, 140);

    const palette = PALETTES[gameVariant] || PALETTES.quiz;
    const particleCount = 48;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Dispersão em leque para cima e para os lados (-155deg a -25deg)
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 0.85);
      const speed = 4.5 + Math.random() * 6.5;
      const typeRand = Math.random();
      const type: 'confetti' | 'star' | 'circle' =
        typeRand < 0.55 ? 'confetti' : typeRand < 0.8 ? 'star' : 'circle';

      particles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: type === 'star' ? 8 + Math.random() * 6 : type === 'confetti' ? 7 + Math.random() * 5 : 4 + Math.random() * 4,
        color: palette[Math.floor(Math.random() * palette.length)],
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.12,
        tilt: Math.random() * Math.PI,
        tiltSpeed: 0.05 + Math.random() * 0.08,
        opacity: 1,
      });
    }

    // Desenho de estrela de 4 pontas
    const drawSparkleStar = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      alpha: number
    ) => {
      context.save();
      context.translate(x, y);
      context.globalAlpha = Math.max(0, Math.min(1, alpha));
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(0, -size);
      context.quadraticCurveTo(0, 0, size, 0);
      context.quadraticCurveTo(0, 0, 0, size);
      context.quadraticCurveTo(0, 0, -size, 0);
      context.quadraticCurveTo(0, 0, 0, -size);
      context.closePath();
      context.fill();
      context.restore();
    };

    const render = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(1, elapsed / totalDuration);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      // Desvanecimento suave nos últimos 1.8 segundos
      const fadeProgress = elapsed > 1800 ? (elapsed - 1800) / (totalDuration - 1800) : 0;
      const baseAlpha = Math.max(0, 1 - fadeProgress);

      particles.forEach((p) => {
        // Dinâmica física: desaceleração horizontal e gravidade suave
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.19; // Gravidade leve para flutuação elegante
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        const alpha = baseAlpha * p.opacity;
        if (alpha <= 0.01) return;

        if (p.type === 'star') {
          drawSparkleStar(ctx, p.x, p.y, p.size * 0.7, p.color, alpha);
        } else if (p.type === 'circle') {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Confete retangular com rotação 3D
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tilt));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.roundRect(-p.size / 2, -p.size / 4, p.size, p.size / 2, 2);
          ctx.fill();
          ctx.restore();
        }
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameVariant]);

  // Cores de brilho para os acentos sutis do selo
  const glowBorderColor =
    gameVariant === 'quiz'
      ? 'from-[#58CC02]/25 via-[#FFC800]/25 to-[#58CC02]/25'
      : gameVariant === 'entre-linhas'
      ? 'from-[#CE82FF]/25 via-[#FFC800]/25 to-[#CE82FF]/25'
      : gameVariant === 'triagem'
      ? 'from-[#1CB0F6]/25 via-[#FFC800]/25 to-[#1CB0F6]/25'
      : 'from-[#FFC800]/30 via-[#F59E0B]/30 to-[#FFC800]/30';

  const sparkleColor =
    gameVariant === 'quiz'
      ? 'text-[#58CC02]'
      : gameVariant === 'entre-linhas'
      ? 'text-[#CE82FF]'
      : gameVariant === 'triagem'
      ? 'text-[#1CB0F6]'
      : 'text-[#FFC800]';

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Canvas para partículas elegantes e leves de celebração */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block pointer-events-none"
      />

      {/* Brilhos cintilantes delicados posicionados ao redor do selo */}
      <div className="absolute top-10 left-1/2 -translate-x-[72px] sm:-translate-x-[85px] animate-sparkle-twinkle delay-100">
        <Sparkles size={18} className={sparkleColor} strokeWidth={2} />
      </div>
      <div className="absolute top-8 left-1/2 translate-x-[54px] sm:translate-x-[68px] animate-sparkle-twinkle [animation-delay:600ms]">
        <Sparkles size={16} className="text-[#FFC800]" strokeWidth={2} />
      </div>
      <div className="absolute top-24 left-1/2 -translate-x-[64px] sm:-translate-x-[78px] animate-sparkle-twinkle [animation-delay:1100ms]">
        <Sparkles size={14} className="text-[#FDE047]" strokeWidth={2} />
      </div>
      <div className="absolute top-26 left-1/2 translate-x-[58px] sm:translate-x-[72px] animate-sparkle-twinkle [animation-delay:400ms]">
        <Sparkles size={15} className={sparkleColor} strokeWidth={2} />
      </div>
    </div>
  );
};
