'use client';
import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const Stars = () => {
  const [mounted, setMounted] = useState(false);
  const yellowStarsRef = useRef([]);
  const whiteStarsRef = useRef([]);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;

      yellowStarsRef.current.forEach((star, i) => {
        gsap.to(star, { x: x * (i + 1) * 1.2 * 15, y: y * (i + 1) * 1.2 * 15, duration: 0.4 });
      });

      whiteStarsRef.current.forEach((star, i) => {
        gsap.to(star, { x: x * (i + 1) * 2.5 * 15, y: y * (i + 1) * 2.5 * 15, duration: 0.5 });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!mounted) return null; // Render nothing on server

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {[...Array(15)].map((_, i) => (
        <span
          key={`yellow-${i}`}
          ref={(el) => (yellowStarsRef.current[i] = el)}
          className="absolute w-1.5 h-1.5 bg-yellow-300 rounded-full opacity-70"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {[...Array(15)].map((_, i) => (
        <span
          key={`white-${i}`}
          ref={(el) => (whiteStarsRef.current[i] = el)}
          className="absolute w-1.5 h-1.5 bg-white opacity-80 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
};

export default Stars;
