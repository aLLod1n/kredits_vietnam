"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface Logo {
  id: string;
  src: string;
}

interface PartnersProps {
  uniqueLogos: Logo[];
}

const Partners: React.FC<PartnersProps> = ({ uniqueLogos }) => {
  const displayedLogos = uniqueLogos.slice(0, 10);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLoaded(true); // Trigger image load when it enters viewport
          }
        });
      },
      { threshold: 0.1 }
    );

    const images = document.querySelectorAll(".lazy-image");
    images.forEach((img) => observer.observe(img));

    return () => {
      observer.disconnect();
    };
  }, []);
  
  return (
    <div className="relative w-full bg-gray-50 py-12 overflow-hidden">
      <h2 className="text-center text-3xl font-extrabold text-gray-600 mb-8">
        Партнерские кредитные компании
      </h2>
      <div className="relative w-full flex items-center">
        <div className="flex animate-marquee whitespace-nowrap">
          {displayedLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-white rounded-lg shadow-md flex items-center justify-center mx-4 cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={`${logo.id} Logo`}
                width={128}
                height={128}
                className="rounded object-contain"
                // priority
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 60s linear infinite;
          display: flex;
          will-change: transform;
          transition: animation-play-state 0.3s ease;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .animate-marquee {
            animation: marquee 60s linear infinite;
          }
        }

        @media (hover: hover) and (pointer: fine) {
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        }

        .animate-marquee::after {
          content: "";
          display: block;
          width: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Partners;
