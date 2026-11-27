"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PointerRef {
  x: number;
  y: number;
}

function createInteractiveFallback2D(
  canvas: HTMLCanvasElement,
  pointer: React.MutableRefObject<PointerRef>
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const particles = Array.from({ length: 120 }, (_, i) => {
    const t = i / 120;
    const angle = i * 2.39996;
    const radius = Math.sqrt(t) * 0.44;
    const colors = ["#163E73", "#0B4DA2", "#5B7FC0"];
    return {
      nx: 0.5 + Math.cos(angle) * radius * 1.15,
      ny: 0.5 + Math.sin(angle) * radius * 0.9,
      phase: i * 0.32,
      size: 1.5 + (i % 3) * 0.9,
      color: colors[i % colors.length],
    };
  });

  let rafId = 0;
  let width = 0;
  let height = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener("resize", resize);

  const start = performance.now();
  const render = (now: number) => {
    const elapsed = (now - start) * 0.001;
    ctx.clearRect(0, 0, width, height);

    const pxOffset = pointer.current.x * 18;
    const pyOffset = -pointer.current.y * 14;

    for (const p of particles) {
      const x = p.nx * width + Math.sin(elapsed * 0.7 + p.phase) * 8 + pxOffset;
      const y = p.ny * height + Math.cos(elapsed * 0.6 + p.phase) * 8 + pyOffset;
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);
  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
  };
}

export default function WebGLHeroMesh({
  pointer,
}: {
  pointer: React.MutableRefObject<PointerRef>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full block";
    container.appendChild(canvas);

    // Probe WebGL context quietly before instantiating Three.js WebGLRenderer
    let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      gl =
        (canvas.getContext("webgl2", {
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
        }) as WebGL2RenderingContext | null) ||
        (canvas.getContext("webgl", {
          alpha: true,
          antialias: false,
        }) as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    if (!gl) {
      // Browser/GPU disabled WebGL: run crisp zero-error 2D Canvas particle mesh instead
      const cleanup2D = createInteractiveFallback2D(canvas, pointer);
      return () => {
        cleanup2D();
        canvas.remove();
      };
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      const cleanup2D = createInteractiveFallback2D(canvas, pointer);
      return () => {
        cleanup2D();
        canvas.remove();
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 5.8);

    const count = 260;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#163E73"),
      new THREE.Color("#0B4DA2"),
      new THREE.Color("#5B7FC0"),
    ];

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = i * 2.39996;
      const radius = Math.sqrt(t) * 5.2;
      positions[i * 3] = Math.cos(angle) * radius * 1.45;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.85;
      positions[i * 3 + 2] = Math.sin(i * 0.45) * 1.1;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Use Three.js r187+ Timer instead of deprecated Clock
    const timer = new THREE.Timer();
    timer.connect(document);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(container);

    const animate = (timestamp: number) => {
      // Pause the heavy work while the hero is offscreen; keep the loop
      // alive so it resumes instantly when scrolled back into view.
      if (!document.hidden && visible) {
        timer.update(timestamp);
        const elapsed = timer.getElapsed();

        points.rotation.y = THREE.MathUtils.lerp(
          points.rotation.y,
          pointer.current.x * 0.24 + elapsed * 0.03,
          0.05
        );
        points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, -pointer.current.y * 0.16, 0.05);

        const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < attr.count; i++) {
          const x = attr.getX(i);
          const y = attr.getY(i);
          const wave =
            Math.sin(x * 0.55 + elapsed * 0.85) * Math.cos(y * 0.55 + elapsed * 0.65) * 0.35;
          attr.setZ(i, wave);
        }
        attr.needsUpdate = true;

        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      timer.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [pointer]);

  return <div ref={containerRef} className="h-full w-full" />;
}
