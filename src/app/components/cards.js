'use client';
import React, { useEffect, useRef } from 'react';
import { FaPaperPlane, FaFolderOpen, FaHeart, FaMagic } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Cards() {
  const cardsRef = useRef([]);
  const sectionRef = useRef(null);

  const features = [
    {
      icon: <FaPaperPlane className="text-white text-xl" />,
      title: 'Generate speed',
      color: 'bg-yellow-400',
      desc: 'You have access to all of the free speed deal courses.',
    },
    {
      icon: <FaFolderOpen className="text-white text-xl" />,
      title: 'Document center',
      color: 'bg-pink-500',
      desc: 'Access and organize all your important learning material.',
    },
    {
      icon: <FaHeart className="text-white text-xl" />,
      title: 'Lovely place',
      color: 'bg-blue-500',
      desc: 'Be in the most amazing place of learning and creation.',
    },
    {
      icon: <FaMagic className="text-white text-xl" />,
      title: 'AI Powered',
      color: 'bg-purple-500',
      desc: 'Generate ideas into photos and videos using AI in 30 seconds.',
    },
  ];

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      // Scroll animation
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Hover zoom + scale (in sequence)
      card.addEventListener('mouseenter', () => {
        gsap.timeline()
          .to(card, {
            z: 300,
            duration: 0.3,
            ease: 'power2.out',
          })
          .to(card, {
            scaleX: 1.1,
            duration: 0.2,
            ease: 'power1.out',
          });
      });

      card.addEventListener('mouseleave', () => {
        gsap.timeline()
          .to(card, {
            scaleX: 1,
            duration: 0.2,
            ease: 'power1.out',
          })
          .to(card, {
            z: 0,
            duration: 0.3,
            ease: 'power2.inOut',
          });
      });

      // Click interaction: deeper zoom and larger scale, then revert
      card.addEventListener('click', () => {
        gsap.timeline()
          .to(card, {
            z: 400,
            duration: 0.3,
            ease: 'power2.out',
          })
          .to(card, {
            scaleX: 1.2,
            duration: 0.2,
            ease: 'power2.out',
          });

        setTimeout(() => {
          gsap.timeline()
            .to(card, {
              scaleX: 1,
              duration: 0.2,
              ease: 'power1.inOut',
            })
            .to(card, {
              z: 0,
              duration: 0.3,
              ease: 'power2.inOut',
            });
        }, 800);
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-6 bg-white text-center perspective-[1200px]"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
        Let’s design better
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="bg-gray-50 rounded-2xl shadow-md p-6 text-left hover:shadow-lg transition transform-style-3d will-change-transform"
          >
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-lg ${item.color} mb-4`}
            >
              {item.icon}
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 text-gray-600 max-w-4xl mx-auto text-sm leading-relaxed">
        I generate visual ideas in 30 seconds. Explore and generate your ideas in an awesome place.
      </p>
    </section>
  );
}

export default Cards;
