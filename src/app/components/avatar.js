'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sellers = [
  {
    name: 'Nima Shahin',
    style: 'Natural style',
    bgImage: '/r (1).jpg',
    avatar: '/a (1).jpg',
  },
  {
    name: 'Franky Neuer',
    style: 'Realistic style',
    bgImage: '/r (2).jpg',
    avatar: '/a (2).jpg',
  },
  {
    name: 'Stephan Sett',
    style: 'Romantic style',
    bgImage: '/r (3).jpg',
    avatar: '/a (3).jpg',
  },
  {
    name: 'Markle Müller',
    style: 'Fantasy style',
    bgImage: '/r (4).jpg',
    avatar: '/a (4).jpg',
  },
];

const ArtboardSellers = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const headingRef = useRef(null);
  const wordRefs = useRef([]);
  const paragraphRef = useRef(null);
  const nameRefs = useRef([]);
  const styleRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 🟢 Animate Heading Words
      const text = headingRef.current.innerText;
      headingRef.current.innerHTML = '';
      const words = text.split(' ');
      wordRefs.current = [];

      words.forEach((word) => {
        const span = document.createElement('span');
        span.textContent = word + ' ';
        span.className = 'inline-block text-gray-900';
        headingRef.current.appendChild(span);
        wordRefs.current.push(span);
      });

      gsap.fromTo(
        wordRefs.current,
        { y: 40, opacity: 0, color: '#000' },
        {
          y: 0,
          opacity: 1,
          color: '#2563eb',
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );

      // 🟡 Paragraph Fade-In
      gsap.fromTo(
        paragraphRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: 'top 90%',
          },
        }
      );

      // 🟣 Card Timeline with Text Inside
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'bottom 20%',
          toggleActions: 'play pause resume reverse',
        },
        defaults: { duration: 0.6, ease: 'bounce.out' },
        repeat: 2,
        repeatDelay: 2,
      });

      cardRefs.current.forEach((card, index) => {
        // Card Bounce
        tl.fromTo(
          card,
          { y: 200, opacity: 0, scale: 0.7 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            onStart: () => {
              card.style.pointerEvents = 'auto';
              card.addEventListener('mouseenter', () =>
                gsap.to(card, { scale: 1.05, duration: 0.3 })
              );
              card.addEventListener('mouseleave', () =>
                gsap.to(card, { scale: 1, duration: 0.3 })
              );
            },
          },
          index * 0.3
        );

        // Name Animation
        tl.fromTo(
          nameRefs.current[index],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          index * 0.3 + 0.1
        );

        // Style Animation
        tl.fromTo(
          styleRefs.current[index],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          index * 0.3 + 0.3
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-6 bg-white max-w-7xl mx-auto">
      <h2 ref={headingRef} className="text-3xl font-bold text-center mb-4">
        Best Art-board Sellers
      </h2>

      <p
        ref={paragraphRef}
        className="text-center text-gray-600 max-w-2xl mx-auto mb-10"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
        fermentum, velit nec vulputate lobortis, nisl nunc scelerisque nulla,
        nec commodo lectus nulla ut massa. Aenean sed lacinia lorem.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {sellers.map((seller, index) => (
          <div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            className="rounded-2xl cursor-pointer overflow-hidden bg-white shadow-md transform transition-all duration-300 pointer-events-none"
          >
            <div className="relative">
              <Image
                src={seller.bgImage}
                alt={seller.name}
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 left-2 bg-white text-sm px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                ⭐ <span>4.9</span>
              </div>
            </div>
            <div className="flex flex-col items-center py-6">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white">
                <Image
                  src={seller.avatar}
                  alt="avatar"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              <p
                ref={(el) => (nameRefs.current[index] = el)}
                className="mt-3 font-semibold text-gray-800"
              >
                {seller.name}
              </p>
              <p
                ref={(el) => (styleRefs.current[index] = el)}
                className="text-sm text-gray-500"
              >
                {seller.style}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArtboardSellers;
