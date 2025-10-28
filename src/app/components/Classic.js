'use client';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Classic() {
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  // 🔁 Looping 3D Tilt Animation on Image
  useEffect(() => {
    gsap.timeline({ repeat: -1, yoyo: true })
      .to(imageRef.current, {
        rotateX: -10,
        rotateY: 10,
        scale: 1.08,
        duration: 2,
        ease: 'power2.inOut',
        transformPerspective: 1000,
        transformOrigin: 'center',
      })
      .to(imageRef.current, {
        rotateX: 10,
        rotateY: -10,
        scale: 1.05,
        duration: 2,
        ease: 'power2.inOut',
      })
      .to(imageRef.current, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 2,
        ease: 'power2.inOut',
      });
  }, []);

  // 🟢 Animate letters of heading on scroll
  useEffect(() => {
    const letters = headingRef.current.querySelectorAll('.animated-letter');
    gsap.fromTo(
      letters,
      {
        y: 20,
        opacity: 0,
        color: '#000000',
      },
      {
        y: 0,
        opacity: 1,
        color: '#2563eb', // blue-600
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      }
    );
  }, []);

  // 🟢 Animate paragraph on scroll
  useEffect(() => {
    gsap.fromTo(
      paragraphRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      }
    );
  }, []);

  // 🧩 Function to split text into span-wrapped letters
  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="animated-letter inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-white">
      {/* 🔹 Left Text Content */}
      <div className="max-w-xl space-y-6 text-center md:text-left">
        <h1
          className="text-4xl md:text-5xl font-extrabold leading-tight text-black"
          ref={headingRef}
        >
          <span className="inline-flex items-center">
            <span className="text-yellow-400 text-5xl mr-2">☀️</span>
            {splitText('We generate visual')}
          </span>
          <br />
          {splitText('ideas in 30 second')}
        </h1>

        <p
          ref={paragraphRef}
          className="text-gray-600 text-lg"
        >
          We generate visual ideas in 30 second. Explore and generate your ideas in an awesome place.
          I generate ideas into visual photos and videos.
        </p>

        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full max-w-md mx-auto md:mx-0">
          <input
            type="text"
            placeholder="What shall I create for you?"
            className="flex-grow bg-transparent outline-none text-sm px-2"
          />
          <button className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center">
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* 🔹 Right Animated Image */}
      <div className="mt-10 md:mt-0 md:ml-10 perspective-[1200px]">
        <div
          ref={imageRef}
          className="w-[350px] h-[350px] rounded-full shadow-xl overflow-hidden"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <Image
            src="/ww.jpg"
            alt="Art visual"
            width={1000}
            height={1000}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}

export default Classic;
