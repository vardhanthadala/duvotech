import createGlobe from "cobe";
import React, { useEffect, useRef } from "react";
import { useSpring } from "react-spring";

interface CountryMarker {
  id: string;
  label: string;
  location: [number, number];
}

const COUNTRY_MARKERS: CountryMarker[] = [
  { id: "india", label: "India", location: [20.59, 78.96] },
  { id: "usa", label: "USA", location: [39.83, -98.58] },
  { id: "uk", label: "UK", location: [54.0, -2.0] },
  { id: "australia", label: "Australia", location: [-25.27, 133.77] },
];

const Globe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);

  const [{ r }, api] = useSpring(() => ({
    r: 0,
    config: {
      mass: 1,
      tension: 280,
      friction: 40,
      precision: 0.001,
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 0;
    let width = canvas.offsetWidth || 600;
    let rafId = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 600;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0,
      dark: 0,
      diffuse: 0,
      mapSamples: 33000,
      mapBrightness: 12,
      baseColor: [1, 1, 1],
      markerColor: [255, 255, 255],
      glowColor: [1, 1, 1],
      offset: [0, 0],
      scale: 1,
      markers: COUNTRY_MARKERS.map((m) => ({
        location: m.location,
        size: 0.03,
        id: m.id,
      })),
    });

    const animate = () => {
      if (pointerInteracting.current === null) {
        phi += 0.003;
      }
      globe.update({
        phi: phi + r.get(),
        width: width * 2,
        height: width * 2,
      });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const fadeTimer = setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    });

    return () => {
      clearTimeout(fadeTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [r]);

  return (
    <div
      data-aos="fade-up-sm"
      data-aos-delay="200"
      className="absolute inset-0 flex items-center justify-center scale-[80%] translate-x-1"
    >
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            pointerInteracting.current =
              e.clientX - pointerInteractionMovement.current;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = "grabbing";
            }
          }}
          onPointerUp={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = "grab";
            }
          }}
          onPointerOut={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) {
              canvasRef.current.style.cursor = "grab";
            }
          }}
          onMouseMove={(e) => {
            if (pointerInteracting.current !== null) {
              const delta = e.clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta;
              api.start({ r: delta / 200 });
            }
          }}
          onTouchMove={(e) => {
            if (pointerInteracting.current !== null && e.touches[0]) {
              const delta = e.touches[0].clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta;
              api.start({ r: delta / 100 });
            }
          }}
          style={{
            width: "100%",
            height: "100%",
            cursor: "grab",
            contain: "layout paint size",
            opacity: 0,
            transition: "opacity 1s ease",
          }}
        />
      </div>

      {COUNTRY_MARKERS.map((marker) => (
        <span
          key={marker.id}
          data-marker={marker.id}
          className="globe-marker-label"
          style={{ positionAnchor: `--cobe-${marker.id}` } as React.CSSProperties}
        >
          {marker.label}
        </span>
      ))}
    </div>
  );
};

export default Globe;
