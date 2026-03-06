// ============================================
// AGENT DESIGNER - PARTICULES ANIMÉES PAR THÈME
// ============================================

import { useEffect, useRef } from 'react';
import { type ThemeType } from '../themes';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  rotation?: number;
  rotationSpeed?: number;
}

interface ParticleBackgroundProps {
  theme: ThemeType;
  isActive: boolean;
}

export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ theme, isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialiser les particules selon le thème
    const particleCount = {
      fire: 30,
      ice: 40,
      summer: 25,
      spring: 35,
      pokemon: 20,
      dinosaur: 25,
      neon: 40,
      magic: 50,
    }[theme] || 30;

    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (theme === 'fire' ? 1 : 0.5),
      vy: theme === 'fire' ? -Math.random() * 2 - 0.5 : 
          theme === 'ice' ? Math.random() * 1 + 0.5 :
          theme === 'summer' ? -Math.random() * 0.5 - 0.2 :
          theme === 'spring' ? Math.random() * 0.5 + 0.2 :
          (Math.random() - 0.5) * 0.5,
      size: Math.random() * (theme === 'neon' ? 3 : 6) + 2,
      opacity: Math.random() * 0.5 + 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    }));

    const drawParticle = (p: Particle) => {
      ctx.save();
      ctx.globalAlpha = p.opacity;

      switch (theme) {
        case 'fire':
          // Flammes montantes
          const fireGradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
          fireGradient.addColorStop(0, 'rgba(255, 200, 50, 0.8)');
          fireGradient.addColorStop(0.5, 'rgba(255, 100, 0, 0.5)');
          fireGradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
          ctx.fillStyle = fireGradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
          ctx.fill();
          break;

        case 'ice':
          // Flocons de neige
          ctx.strokeStyle = 'rgba(200, 240, 255, 0.8)';
          ctx.lineWidth = 1;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -p.size);
            ctx.stroke();
            ctx.rotate(Math.PI / 3);
          }
          break;

        case 'summer':
          // Bulles
          const bubbleGradient = ctx.createRadialGradient(
            p.x - p.size * 0.3, p.y - p.size * 0.3, 0,
            p.x, p.y, p.size
          );
          bubbleGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
          bubbleGradient.addColorStop(0.5, 'rgba(100, 200, 255, 0.3)');
          bubbleGradient.addColorStop(1, 'rgba(100, 200, 255, 0.1)');
          ctx.fillStyle = bubbleGradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.stroke();
          break;

        case 'spring':
          // Pétales de fleurs
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          ctx.fillStyle = `rgba(255, ${150 + Math.random() * 100}, ${180 + Math.random() * 75}, 0.7)`;
          for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.ellipse(0, -p.size, p.size * 0.4, p.size, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.rotate((Math.PI * 2) / 5);
          }
          break;

        case 'pokemon':
          // Mini pokeballs
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          // Partie rouge
          ctx.fillStyle = 'rgba(239, 68, 68, 0.7)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, Math.PI, 0);
          ctx.fill();
          // Partie blanche
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI);
          ctx.fill();
          // Bande centrale
          ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.fillRect(-p.size, -1, p.size * 2, 2);
          // Bouton
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
          break;

        case 'dinosaur':
          // Os flottants
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          ctx.fillStyle = 'rgba(200, 200, 180, 0.6)';
          ctx.beginPath();
          ctx.roundRect(-p.size, -p.size * 0.3, p.size * 2, p.size * 0.6, p.size * 0.3);
          ctx.fill();
          break;

        case 'neon':
          // Lignes néon
          ctx.shadowBlur = 10;
          ctx.shadowColor = Math.random() > 0.5 ? '#d946ef' : '#22d3ee';
          ctx.fillStyle = Math.random() > 0.5 ? 'rgba(217, 70, 239, 0.8)' : 'rgba(34, 211, 238, 0.8)';
          ctx.fillRect(p.x, p.y, p.size, p.size);
          ctx.shadowBlur = 0;
          break;

        case 'magic':
          // Étoiles scintillantes
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          ctx.fillStyle = `rgba(255, 215, ${100 + Math.random() * 100}, ${p.opacity})`;
          const spikes = 5;
          const outerRadius = p.size;
          const innerRadius = p.size * 0.4;
          ctx.beginPath();
          for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / spikes;
            ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
          }
          ctx.closePath();
          ctx.fill();
          break;
      }

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        // Mettre à jour la position
        p.x += p.vx;
        p.y += p.vy;
        if (p.rotation !== undefined && p.rotationSpeed !== undefined) {
          p.rotation += p.rotationSpeed;
        }

        // Rebondir ou réinitialiser
        if (theme === 'fire') {
          if (p.y < -p.size * 2) {
            p.y = canvas.height + p.size * 2;
            p.x = Math.random() * canvas.width;
          }
        } else if (theme === 'ice' || theme === 'summer') {
          if (p.y > canvas.height + p.size * 2) {
            p.y = -p.size * 2;
            p.x = Math.random() * canvas.width;
          }
        } else {
          if (p.x < -p.size || p.x > canvas.width + p.size) {
            p.vx *= -1;
          }
          if (p.y < -p.size || p.y > canvas.height + p.size) {
            p.vy *= -1;
          }
        }

        // Oscillation pour certains thèmes
        if (theme === 'spring') {
          p.x += Math.sin(p.y * 0.01) * 0.5;
        }

        drawParticle(p);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [theme, isActive]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
};
