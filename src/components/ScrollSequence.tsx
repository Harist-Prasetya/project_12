"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 541;
const FRAME_PREFIX = "projects_12_";

function getFramePath(index: number): string {
  const padded = String(index).padStart(5, "0");
  return `/frames/${FRAME_PREFIX}${padded}.jpg`;
}

/* ===== TEXT SECTIONS ===== */
interface TextSection {
  id: string;
  startProgress: number;
  endProgress: number;
  fadeInEnd: number;
  fadeOutStart: number;
  headline: string;
  subtext: string;
  alignment: "center" | "left" | "right";
  tag?: string;
  glowColor: string;
}

const TEXT_SECTIONS: TextSection[] = [
  {
    id: "hero",
    startProgress: 0.0,
    fadeInEnd: 0.02,
    fadeOutStart: 0.08,
    endProgress: 0.12,
    headline: "COSMOS",
    subtext: "Where Stone Meets Starlight",
    alignment: "center",
    tag: "SCROLL TO EXPLORE",
    glowColor: "220, 220, 255",       // cool white — starlight
  },
  {
    id: "guardian",
    startProgress: 0.12,
    fadeInEnd: 0.16,
    fadeOutStart: 0.26,
    endProgress: 0.30,
    headline: "The Guardian",
    subtext:
      "Eternal vigilance carved in marble — wings unfurled against the infinite. A sentinel between worlds, watching over the threshold of the unknown.",
    alignment: "left",
    glowColor: "160, 120, 255",       // violet — purple portal
  },
  {
    id: "warrior",
    startProgress: 0.32,
    fadeInEnd: 0.36,
    fadeOutStart: 0.46,
    endProgress: 0.50,
    headline: "The Warrior",
    subtext:
      "Forged in celestial fire — every sinew a testament to divine craft. Blade drawn against the void, embodying the unyielding spirit of creation.",
    alignment: "right",
    glowColor: "90, 90, 255",         // blue — celestial blue portal
  },
  {
    id: "reckoning",
    startProgress: 0.50,
    fadeInEnd: 0.54,
    fadeOutStart: 0.64,
    endProgress: 0.68,
    headline: "The Reckoning",
    subtext:
      "Power distilled to its purest form — raw, unrelenting, crimson. When light bends to will and shadow yields to purpose.",
    alignment: "left",
    glowColor: "255, 60, 60",         // crimson — red power
  },
  {
    id: "conquest",
    startProgress: 0.68,
    fadeInEnd: 0.72,
    fadeOutStart: 0.82,
    endProgress: 0.86,
    headline: "The Conquest",
    subtext:
      "Through darkness, dominion — the eternal ride toward glory. Hooves thundering across the plane of existence, unstoppable and divine.",
    alignment: "right",
    glowColor: "0, 255, 120",         // green — conquest glow
  },
  {
    id: "void",
    startProgress: 0.86,
    fadeInEnd: 0.90,
    fadeOutStart: 0.96,
    endProgress: 1.0,
    headline: "Enter the Void",
    subtext:
      "Step through. The portal awaits. A realm beyond form, beyond time — pure luminance beckons.",
    alignment: "center",
    tag: "CTA",
    glowColor: "0, 229, 255",         // cyan — void portal
  },
];

/* ===== TEXT OVERLAY COMPONENT ===== */
function TextOverlay({
  section,
  scrollProgress,
}: {
  section: TextSection;
  scrollProgress: number;
}) {
  let opacity = 0;
  if (
    scrollProgress >= section.startProgress &&
    scrollProgress <= section.endProgress
  ) {
    if (scrollProgress < section.fadeInEnd) {
      opacity =
        (scrollProgress - section.startProgress) /
        (section.fadeInEnd - section.startProgress);
    } else if (scrollProgress > section.fadeOutStart) {
      opacity =
        1 -
        (scrollProgress - section.fadeOutStart) /
          (section.endProgress - section.fadeOutStart);
    } else {
      opacity = 1;
    }
  }

  const normalizedProgress =
    (scrollProgress - section.startProgress) /
    (section.endProgress - section.startProgress);
  const yTranslate = Math.max(0, Math.min(1, normalizedProgress));
  const translateY = 30 - yTranslate * 60;

  if (opacity <= 0.01) return null;

  const alignmentClass =
    section.alignment === "center"
      ? "text-overlay-center"
      : section.alignment === "left"
        ? "text-overlay-left"
        : "text-overlay-right";

  const g = section.glowColor;

  return (
    <div
      className={`text-overlay ${alignmentClass}`}
      style={{
        opacity: Math.max(0, Math.min(1, opacity)),
        transform: `translateY(${translateY}px)`,
        "--glow": g,
      } as React.CSSProperties}
    >
      <div className="text-overlay-content">
        <div className="accent-line" />
        {section.id === "hero" ? (
          <>
            <h1 className="headline-hero">{section.headline}</h1>
            <p className="tagline">{section.subtext}</p>
          </>
        ) : section.tag === "CTA" ? (
          <>
            <h2 className="headline-section">{section.headline}</h2>
            <p className="subtext">{section.subtext}</p>
            <button className="cta-button">
              <span>Explore Now</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </>
        ) : (
          <>
            <h2 className="headline-section">{section.headline}</h2>
            <p className="subtext">{section.subtext}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ===== LOADING SCREEN ===== */
function LoadingScreen({ progress }: { progress: number }) {
  return (
    <motion.div
      className="loading-container"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="loading-brand">COSMOS</span>
      <div className="loading-bar-track">
        <div
          className="loading-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="loading-percentage">{Math.round(progress)}%</span>
    </motion.div>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function ScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(-1);
  const rafRef = useRef<number>(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);

  /* ===== DRAW FRAME — COVER FIT ===== */
  const drawFrame = useCallback(
    (frameIndex: number, force = false) => {
      if (!force && frameIndex === currentFrameRef.current) return;

      const canvas = canvasRef.current;
      const images = imagesRef.current;
      if (!canvas) return;

      // Find a valid frame: try exact index, then search nearby
      let img = images[frameIndex];
      if (!img) {
        // Search nearby frames for a valid one (prefer lower index)
        for (let offset = 1; offset <= 5; offset++) {
          if (images[frameIndex - offset]) {
            img = images[frameIndex - offset];
            break;
          }
          if (images[frameIndex + offset]) {
            img = images[frameIndex + offset];
            break;
          }
        }
        // If still no valid frame, don't clear — keep what's on canvas
        if (!img) return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const viewW = window.innerWidth;
      const viewH = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      const bufferW = Math.round(viewW * dpr);
      const bufferH = Math.round(viewH * dpr);

      if (canvas.width !== bufferW || canvas.height !== bufferH) {
        canvas.width = bufferW;
        canvas.height = bufferH;
      }

      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;

      // Cover fit — fill entire canvas, center and crop
      const imgAspect = imgW / imgH;
      const canvasAspect = bufferW / bufferH;

      let srcX = 0,
        srcY = 0,
        srcW = imgW,
        srcH = imgH;

      if (canvasAspect > imgAspect) {
        const newSrcH = imgW / canvasAspect;
        srcY = (imgH - newSrcH) / 2;
        srcH = newSrcH;
      } else {
        const newSrcW = imgH * canvasAspect;
        srcX = (imgW - newSrcW) / 2;
        srcW = newSrcW;
      }

      // Draw directly over previous frame — no clearRect needed
      ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, bufferW, bufferH);
      currentFrameRef.current = frameIndex;
    },
    []
  );

  /* ===== SCROLL PROGRESS CALCULATOR ===== */
  const getScrollProgress = useCallback(() => {
    const container = containerRef.current;
    if (!container) return 0;

    const rect = container.getBoundingClientRect();
    const containerTop = rect.top;
    const containerHeight = rect.height;
    const viewportHeight = window.innerHeight;

    // Progress: 0 when container top is at viewport top,
    //           1 when container bottom is at viewport bottom
    const scrollableDistance = containerHeight - viewportHeight;
    const scrolled = -containerTop;
    return Math.max(0, Math.min(1, scrolled / scrollableDistance));
  }, []);

  /* ===== PRELOAD ALL FRAMES ===== */
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          images[index] = img;
          loadedCount++;
          setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
          resolve();
        };
        img.src = getFramePath(index);
      });
    };

    const BATCH_SIZE = 40;
    const loadBatch = async (startIdx: number) => {
      const batch: Promise<void>[] = [];
      for (
        let i = startIdx;
        i < Math.min(startIdx + BATCH_SIZE, TOTAL_FRAMES);
        i++
      ) {
        batch.push(loadImage(i));
      }
      await Promise.all(batch);
      if (startIdx + BATCH_SIZE < TOTAL_FRAMES) {
        await loadBatch(startIdx + BATCH_SIZE);
      }
    };

    loadBatch(0).then(() => {
      imagesRef.current = images;
      setIsLoading(false);
      requestAnimationFrame(() => {
        drawFrame(0, true);
      });
    });
  }, [drawFrame]);

  /* ===== NATIVE SCROLL LISTENER ===== */
  useEffect(() => {
    if (isLoading) return;

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const progress = getScrollProgress();
        const frameIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1)))
        );
        setCurrentProgress(progress);
        drawFrame(frameIndex);
      });
    };

    // Initial sync
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isLoading, drawFrame, getScrollProgress]);

  /* ===== RESIZE HANDLER ===== */
  useEffect(() => {
    const handleResize = () => {
      const current = currentFrameRef.current;
      if (current >= 0) {
        requestAnimationFrame(() => {
          drawFrame(current, true);
        });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  return (
    <>
      {isLoading && <LoadingScreen progress={loadProgress} />}

      <div
        ref={containerRef}
        style={{ height: "1500vh", position: "relative" }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            overflow: "hidden",
            background: "#050505",
          }}
        >
          <canvas
            ref={canvasRef}
            style={{
              display: "block",
              width: "100%",
              height: "100%",
            }}
          />

          {!isLoading &&
            TEXT_SECTIONS.map((section) => (
              <TextOverlay
                key={section.id}
                section={section}
                scrollProgress={currentProgress}
              />
            ))}

          {!isLoading && currentProgress < 0.04 && (
            <motion.div
              className="scroll-indicator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <span>Scroll</span>
              <div className="scroll-line" />
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
