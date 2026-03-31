import React from "react";

export const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  click?: number;
  opacity?: number;
  scale?: number;
}> = ({ x, y, click = 0, opacity = 1, scale = 1 }) => {
  const ringSize = 18 + click * 22;
  const ringOpacity = Math.max(0, 0.28 - click * 0.2);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-12px, -8px) scale(${scale})`,
        opacity,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 10,
          top: 9,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          borderRadius: "50%",
          border: `2px solid rgba(15,255,161,${ringOpacity})`,
          backgroundColor: `rgba(15,255,161,${Math.max(0, 0.14 - click * 0.1)})`,
        }}
      />
      <svg width="30" height="36" viewBox="0 0 30 36" fill="none">
        <path
          d="M4 3L24.5 18.5L16 20.7L19.2 31.8L14 33.6L10.8 22.6L4 28V3Z"
          fill="white"
          stroke="#111827"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
