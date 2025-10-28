'use client';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const leftRef = useRef(null);
  const centerRef = useRef(null);
  const buttonRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Left Image Animation
      gsap.from(leftRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: leftRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Center Image Animation
      gsap.from(centerRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: centerRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Button Animation
      gsap.from(buttonRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Right Image Animation
      gsap.from(rightRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        delay: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: rightRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-white flex flex-col justify-center items-center text-center p-8"
    >
      <h1
        ref={headingRef}
        className="text-4xl md:text-6xl font-bold text-gray-900 mb-8"
      >
        Let Create AI Visual Art
      </h1>

      <div className="flex flex-wrap justify-center gap-6 mb-10">
        {/* Left image */}
        <div
          ref={leftRef}
          className="w-40 h-40 rounded-full overflow-hidden shadow-md"
        >
          <Image
            src="/a (1).jpg"
            alt="Left"
            width={160}
            height={160}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Center image */}
        <div
          ref={centerRef}
          className="w-52 h-52 rounded-full overflow-hidden shadow-lg"
        >
          <Image
            src="/ww.jpg"
            alt="Center"
            width={208}
            height={208}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Right image */}
        <div
          ref={rightRef}
          className="w-40 h-40 rounded-full overflow-hidden shadow-md"
        >
          <Image
            src="/a (2).jpg"
            alt="Right"
            width={160}
            height={160}
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Button */}
      <button
        ref={buttonRef}
        className="bg-black text-white px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition-transform"
      >
        Generate AI Art
      </button>
    </section>
  );
}

export default Hero;
