import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface HolographicOverlayProps {
  active?: boolean;
}

export const HolographicOverlay: React.FC<HolographicOverlayProps> = ({ active = true }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !active) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rotateY = ((mouseX / width) - 0.5) * 20; // -10 to 10 deg
    const rotateX = ((mouseY / height) - 0.5) * -20; // 10 to -10 deg

    setRotate({ x: rotateX, y: rotateY });
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setOpacity(0);
  };

  return (
    <div
      ref={ref}
      className="absolute inset-0 z-20 pointer-events-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
    >
      <motion.div
        className="w-full h-full absolute inset-0 pointer-events-none mix-blend-color-dodge"
        animate={{
          opacity: opacity,
          background: `
            linear-gradient(
              115deg, 
              transparent 20%, 
              rgba(255, 255, 255, 0.4) 40%, 
              rgba(255, 255, 255, 0.6) 50%, 
              rgba(255, 255, 255, 0.4) 60%, 
              transparent 80%
            ),
            linear-gradient(
              ${115 + rotate.x * 2}deg,
              transparent 10%,
              rgba(255, 0, 150, 0.3) 30%,
              rgba(0, 255, 255, 0.3) 50%,
              rgba(255, 255, 0, 0.3) 70%,
              transparent 90%
            )
          `,
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
};
