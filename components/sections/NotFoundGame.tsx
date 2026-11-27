"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface Orb {
  x: number;
  y: number;
  vy: number;
  r: number;
  kind: "pixel" | "noise";
}

export function NotFoundGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [playing, setPlaying] = useState(true);
  const paddleXRef = useRef(210);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    let rafId = 0;
    let frame = 0;
    let localScore = 0;
    const orbs: Orb[] = [];

    const spawn = () => {
      const isNoise = frame % 4 === 0;
      orbs.push({
        x: 24 + ((frame * 73) % (width - 48)),
        y: -16,
        vy: isNoise ? 2.8 : 2.2 + Math.min(2.2, localScore * 0.08),
        r: isNoise ? 11 : 10,
        kind: isNoise ? "noise" : "pixel",
      });
    };

    const loop = () => {
      frame += 1;
      if (playing && frame % 34 === 0) {
        spawn();
      }

      ctx.clearRect(0, 0, width, height);

      // Background diagonal lines
      ctx.strokeStyle = "rgba(91, 127, 192, 0.12)";
      ctx.lineWidth = 1;
      for (let x = -height; x < width + height; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
        ctx.stroke();
      }

      // Paddle
      const pw = 88;
      const ph = 12;
      const px = Math.max(0, Math.min(width - pw, paddleXRef.current - pw / 2));
      const py = height - 28;
      ctx.fillStyle = "#0B4DA2";
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 6);
      ctx.fill();

      // Orbs update & draw
      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        if (playing) o.y += o.vy;

        ctx.beginPath();
        if (o.kind === "pixel") {
          ctx.fillStyle = "#5B7FC0";
          ctx.roundRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2, 5);
          ctx.fill();
        } else {
          ctx.fillStyle = "#E11D48";
          ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Collision with paddle
        if (
          playing &&
          o.y + o.r >= py &&
          o.y - o.r <= py + ph &&
          o.x >= px - 6 &&
          o.x <= px + pw + 6
        ) {
          orbs.splice(i, 1);
          if (o.kind === "pixel") {
            localScore += 1;
            setScore(localScore);
            setBest((b) => Math.max(b, localScore));
          } else {
            setPlaying(false);
          }
          continue;
        }

        if (o.y - o.r > height) {
          orbs.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    paddleXRef.current = (e.clientX - rect.left) * scaleX;
  };

  return (
    <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-xl max-w-lg mx-auto">
      <div className="mb-3 flex items-center justify-between text-xs font-[family-name:var(--font-mono)]">
        <span className="text-[var(--text-secondary)]">
          Catch <strong className="text-[#0B4DA2] dark:text-[#85A3D6]">Blue Pixels</strong> · Dodge{" "}
          <strong className="text-rose-500">Red Noise</strong>
        </span>
        <span className="text-[var(--text-primary)] font-semibold">
          Score: {score} · Best: {best}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0A0F1C]">
        <canvas
          ref={canvasRef}
          width={480}
          height={250}
          onPointerMove={handlePointer}
          className="w-full h-auto block cursor-crosshair touch-none"
        />
        {!playing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0F1C]/80 backdrop-blur-xs text-white gap-3">
            <p className="font-[family-name:var(--font-display)] text-xl font-bold">
              Caught Red Noise! Score: {score}
            </p>
            <button
              type="button"
              onClick={() => {
                setScore(0);
                setPlaying(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B4DA2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B7FC0] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
