"use client";

import React from "react";
import Image from "next/image";
import microCompanies from "../../data/microCompanies.json";

const Partners = () => {
  // Filter unique logos by ID
  const uniqueLogos = Array.from(
    new Map(
      microCompanies.map((bank) => [
        bank.name,
        { id: bank.name, src: bank.icon },
      ])
    ).values()
  );

  // Duplicate logos to create a seamless marquee effect
  const logosToDisplay = uniqueLogos.concat(uniqueLogos);

  console.log(logosToDisplay, "logosToDisplay");
  

  return (
    <div className="relative w-full bg-gray-50 py-12 overflow-hidden">
      <h2 className="text-center text-3xl font-extrabold text-gray-600 mb-8">
        Партнерские кредитные компании
      </h2>
      <div className="relative w-full flex items-center">
        <div className="flex animate-marquee whitespace-nowrap">
          {logosToDisplay.map((logo, index) => (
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
                priority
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
          /* Ensure the marquee pauses when hovered */
          transition: animation-play-state 0.3s ease;
        }

        /* Pause the animation when hovered */
        .animate-marquee:hover {
          animation-play-state: paused;
        }

        /* Adjust animation duration for smaller screens */
        @media (max-width: 640px) {
          .animate-marquee {
            animation: marquee 60s linear infinite;
          }
        }

        /* Optional: Pause animation on hover only for devices that support hover */
        @media (hover: hover) and (pointer: fine) {
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        }

        /* Ensure the marquee loops seamlessly by duplicating logos */
        .animate-marquee::after {
          content: "";
          display: block;
          width: 100%;
        }

        /* Reduce motion for users who prefer it */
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
