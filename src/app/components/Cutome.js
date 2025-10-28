'use client';

import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { FaArrowDown } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const CustomAIDesign = () => {
  const [mounted, setMounted] = useState(false); // ✅ client-only
  const buttonRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const textHeadingRef = useRef(null);
  const sectionRef = useRef(null);
  const starsRef = useRef([]);

  useEffect(() => {
    setMounted(true); // Only render stars after mount

    const ctx = gsap.context(() => {
      const split = new SplitType(textHeadingRef.current, { types: 'lines' });

      gsap.from(split.lines, {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textHeadingRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      });

      const buttonSpan = buttonRef.current.querySelector('span.text');
      const chars = buttonSpan.innerText.split('');
      buttonSpan.innerHTML = '';
      chars.forEach((char) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.className = 'inline-block transition-transform duration-300';
        buttonSpan.appendChild(span);
      });

      const charSpans = buttonSpan.querySelectorAll('span');
      gsap.from(charSpans, {
        opacity: 0,
        y: 10,
        stagger: 0.04,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 95%',
        },
      });

      buttonRef.current.addEventListener('mouseenter', () => {
        gsap.fromTo(
          charSpans,
          { y: 0 },
          {
            y: -10,
            stagger: 0.03,
            ease: 'back.out(1.7)',
            duration: 0.3,
          }
        );
      });

      gsap.to(imageRef.current, {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(buttonRef.current, {
        boxShadow: '0 0 25px rgba(0,255,150,0.6)',
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'power1.inOut',
      });

      gsap.fromTo(
        [imageRef.current, textRef.current, buttonRef.current],
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      const handleMouseMove = (e) => {
        const { innerWidth, innerHeight } = window;
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;

        starsRef.current.forEach((star, index) => {
          const move = (index + 1) * 2;
          gsap.to(star, {
            x: x * move * 20,
            y: y * move * 20,
            duration: 0.4,
            ease: 'power1.out',
          });
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        split.revert();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-20 bg-white max-w-7xl mx-auto overflow-hidden"
    >
      {/* 🌟 Stars (only after mounted to avoid hydration issues) */}
      {mounted &&
        [...Array(12)].map((_, i) => (
          <span
            key={i}
            ref={(el) => (starsRef.current[i] = el)}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full opacity-50 pointer-events-none"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

      {/* 🖼 Image */}
      <div
        ref={imageRef}
        className="w-80 h-80 rounded-full overflow-hidden shadow-lg z-10"
      >
        <Image
          src="/thiru.jpg"
          alt="AI Design"
          width={400}
          height={400}
          className="object-cover w-full h-full"
        />
      </div>

      {/* 📝 Text + Button */}
      <div ref={textRef} className="max-w-xl text-center md:text-left z-10">
        <h2
          ref={textHeadingRef}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
        >
          We also generate custom AI designs
        </h2>

        <p className="text-gray-600 text-lg mb-6">
          We generate visual ideas in 30 seconds. Explore and generate your
          ideas in an awesome place. Turn your imagination into visual photos
          and videos.
        </p>

        <button
          ref={buttonRef}
          className="relative flex items-center gap-2 px-6 py-3 rounded-full border border-green-400 text-green-100 font-semibold text-lg bg-black hover:shadow-[0_0_30px_#00ff88] transition-all duration-300"
        >
          <span className="text inline-block">Leave your request →</span>
          <FaArrowDown className="text-md" />
        </button>
      </div>
    </section>
  );
};

export default CustomAIDesign;
