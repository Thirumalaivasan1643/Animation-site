'use client';

import React, { useEffect, useRef } from 'react';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const headingRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      headingRefs.current.forEach((el) => {
        const split = new SplitType(el, { types: 'lines' });

        gsap.from(split.lines, {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-gray-900 text-gray-300 px-6 py-12 mt-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo and description */}
        <div>
          <h2
            className="text-2xl font-bold text-white mb-4"
            ref={(el) => (headingRefs.current[0] = el)}
          >
            ArtBoard ✨
          </h2>
          <p className="text-sm">
            Bringing your imagination to life with powerful visual generation
            tools. Unleash creativity in seconds.
          </p>
          <div className="flex gap-4 mt-4">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3
            className="font-semibold text-white mb-3"
            ref={(el) => (headingRefs.current[1] = el)}
          >
            🏢 Company
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Press
              </a>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3
            className="font-semibold text-white mb-3"
            ref={(el) => (headingRefs.current[2] = el)}
          >
            🛠️ Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:underline">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3
            className="font-semibold text-white mb-3"
            ref={(el) => (headingRefs.current[3] = el)}
          >
            📬 Subscribe
          </h3>
          <p className="text-sm mb-3">
            Get weekly updates and inspiration straight to your inbox.
          </p>
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-r-md hover:bg-yellow-300 font-semibold text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="text-center mt-10 text-xs text-gray-500">
        © {new Date().getFullYear()} ArtBoard. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
