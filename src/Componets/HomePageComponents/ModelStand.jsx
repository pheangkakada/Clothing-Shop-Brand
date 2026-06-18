import React, { useState, useEffect, useRef } from "react";
import ModelImg from "../../assets/model.png";

const LOGO_ASSETS = [
  {
    id: "zara",
    name: "ZARA",
    url: "https://i.pinimg.com/736x/56/e1/e9/56e1e9c13163db7a73f4213da89ce369.jpg",
    width: 170,
  },
  {
    id: "alo",
    name: "Louis Vuitton",
    url: "https://i.pinimg.com/1200x/01/92/06/019206e0caf2d2088c95a014c8845d00.jpg",
    width: 170,
  },
  {
    id: "dior",
    name: "Versace",
    url: "https://i.pinimg.com/736x/5c/37/78/5c377875eb0ab36454d5c47ca4d07553.jpg",
    width: 170,
  },
  {
    id: "gucci",
    name: "Gucci",
    url: "https://i.pinimg.com/736x/09/2c/fd/092cfd2cc522d356d2877a2987c30070.jpg",
    width: 170,
  },
  {
    id: "prada",
    name: "Prada",
    url: "https://i.pinimg.com/1200x/2b/a5/35/2ba5358ce1e24417f401a09385e0c4c1.jpg",
    width: 170,
  },
  {
    id: "chanel",
    name: "chanel",
    url: "https://i.pinimg.com/736x/f2/05/68/f205680de460975cf0d2abebd3a4acde.jpg",
    width: 170,
  },
  {
    id: "lv",
    name: "TEN",
    url: "https://i.pinimg.com/1200x/22/c4/78/22c4786249613ce1e71cbddafd0a5678.jpg",
    width: 170,
  },
];

const MODEL_ASSETS = [
  {
    id: "single",
    name: "Star-Jacket Cyberpunk",
    url: ModelImg,
    scale: 1.4,
  },
  {
    id: "group",
    name: "The Trio",
    url: "watermarked_img_5119177400110314036.png",
    scale: 0.85,
  },
];

export default function ModelStand() {
  const [angle, setAngle] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const speed = 1;
  const direction = 1;
  const radiusX = 380;
  const radiusY = 120;
  const logoScale = 0.8;
  const dofBlur = true;

  const dragStartRef = useRef(0);
  const angleAtDragStartRef = useRef(0);
  const velocityRef = useRef(0.45);
  const animRef = useRef(null);
  const lastMouseXRef = useRef(0);

  const renderedLogos = LOGO_ASSETS;
  const selectedModel = MODEL_ASSETS[0];

  useEffect(() => {
    let last = performance.now();

    const animate = (now) => {
      const delta = Math.min((now - last) / 16.666, 2);
      last = now;

      if (!isDragging) {
        const target = isPlaying ? 0.45 * speed * direction : 0;
        velocityRef.current += (target - velocityRef.current) * 0.08;
      }

      setAngle((prev) => (prev + velocityRef.current * delta + 360) % 360);

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animRef.current);
  }, [isPlaying, isDragging]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    lastMouseXRef.current = e.clientX;
    angleAtDragStartRef.current = angle;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;

    const dx = e.clientX - dragStartRef.current;
    const delta = e.clientX - lastMouseXRef.current;

    velocityRef.current = delta * 0.4;
    lastMouseXRef.current = e.clientX;

    setAngle((angleAtDragStartRef.current + dx * 0.4 + 360) % 360);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="w-full min-h-screen bg-white overflow-hidden"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div className="w-full h-screen flex items-center justify-center p-8">
        <div
          className="relative w-full max-w-6xl aspect-[4/3] flex items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ touchAction: "none" }}
          onPointerDown={handlePointerDown}
        >
          {/* Model */}
          <img
            src={selectedModel.url}
            alt={selectedModel.name}
            className="absolute max-h-[70vh] object-contain z-20"
            style={{
              transform: `scale(${selectedModel.scale})`,
            }}
          />

          {/* Background title */}
          <div className="absolute text-center z-0 pointer-events-none">
            <h1 className="text-[10rem] font-light tracking-[0.25em] text-black/20 ">
              METAVERSE
            </h1>
            <h1 className="text-[10rem] font-light tracking-[0.25em] text-black/50 ">
              METAVERSE
            </h1>
            <h1 className="text-[10rem] font-light tracking-[0.25em] text-black/20 ">
              METAVERSE
            </h1>
            <p className="text-xl tracking-[0.5em] text-black mt-3">
              FASHION COLLECTION
            </p>
          </div>

          {/* Orbit logos */}
          {renderedLogos.map((logo, i) => {
            const total = renderedLogos.length;
            const a = angle + i * (360 / total);
            const rad = (a * Math.PI) / 180;

            const x = Math.sin(rad) * radiusX;
            const y = Math.cos(rad) * radiusY;
            const z = Math.cos(rad);

            const scale = logoScale * (0.8 + (z + 1) * 0.2);
            const opacity = 0.35 + ((z + 1) / 2) * 0.65;

            return (
              <div
                key={logo.id}
                className="absolute transition-transform duration-75"
                style={{
                  transform: `translate(${x}px, ${y}px) scale(${scale})`,
                  zIndex: Math.round((z + 1) * 100),
                }}
              >
                <div className="border  rounded-full overflow-hidden">
                  <img
                    src={logo.url}
                    alt={logo.name}
                    style={{ width: logo.width }}
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
