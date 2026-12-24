import React, { useMemo } from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { THEME } from "../theme";

interface ConfettiProps {
  count?: number;
  startFrame?: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotSpeed: number;
  size: number;
  color: string;
  shape: "rect" | "circle";
}

export const Confetti: React.FC<ConfettiProps> = ({
  count = 45,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const relFrame = Math.max(0, frame - startFrame);

  const colors = [
    THEME.colors.yellow,
    THEME.colors.green,
    THEME.colors.red,
    THEME.colors.blue,
    THEME.colors.purple,
    THEME.colors.black,
  ];

  const particles = useMemo<Particle[]>(() => {
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI + (Math.sin(i * 123) * 0.5);
      const speed = 15 + (Math.sin(i * 456) + 1) * 20;
      list.push({
        id: i,
        x: 0,
        y: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 15,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (10 + (i % 15) * 5),
        size: 14 + (i % 8) * 3,
        color: colors[i % colors.length],
        shape: i % 3 === 0 ? "circle" : "rect",
      });
    }
    return list;
  }, [count]);

  if (relFrame < 0 || relFrame > 90) return null;

  const opacity = interpolate(relFrame, [0, 5, 60, 90], [0, 1, 1, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 50,
        opacity,
      }}
    >
      {particles.map((p) => {
        // Simple physics simulation based on frame count
        const px = p.vx * relFrame * 0.7;
        const py = p.vy * relFrame * 0.7 + 0.5 * 1.4 * relFrame * relFrame;
        const rot = p.rotSpeed * relFrame;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: p.size,
              height: p.shape === "circle" ? p.size : p.size * 0.6,
              backgroundColor: p.color,
              border: "2px solid #000000",
              borderRadius: p.shape === "circle" ? "50%" : "4px",
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </div>
  );
};
