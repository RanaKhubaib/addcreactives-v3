"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const WebGLHeroMesh = dynamic(() => import("./WebGLHeroMesh"), {
  ssr: false,
  loading: () => null,
});

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to the static gradient mesh
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function WebGLHeroBg() {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [ready, setReady] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 550 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setReady(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const mountCanvas = ready && !prefersReduced && !isMobile;

  useEffect(() => {
    if (!mountCanvas) return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mountCanvas]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Static CSS gradient mesh fallback — renders immediately at zero JS cost */}
      <div className="absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(11,77,162,0.16)_0%,rgba(91,127,192,0.07)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(91,127,192,0.22)_0%,rgba(11,77,162,0.1)_48%,transparent_72%)] blur-2xl" />
      <div className="absolute bottom-[-18%] left-[-8%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(91,127,192,0.14)_0%,rgba(22,62,115,0.05)_50%,transparent_75%)] blur-2xl" />

      {/* Interactive WebGL / 2D fallback particle field lazy-loaded after idle on desktop */}
      {mountCanvas && (
        <div className="absolute inset-0 opacity-75 dark:opacity-90">
          <CanvasErrorBoundary>
            <WebGLHeroMesh pointer={pointerRef} />
          </CanvasErrorBoundary>
        </div>
      )}
    </div>
  );
}
