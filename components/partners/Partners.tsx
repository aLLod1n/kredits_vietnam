"use client";

import React from "react";
import Image from "next/image";
import { micro } from "../../data/micro";

const Partners = () => {
  // Filter unique logos by ID
  const uniqueLogos = Array.from(
    new Map(
      micro.map((bank) => [bank.name, { id: bank.name, src: bank.icon }])
    ).values()
  );

  // Duplicate logos for seamless looping
  const logosToDisplay = uniqueLogos.concat(uniqueLogos);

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
              className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-white rounded-lg shadow-md flex items-center justify-center mx-4"
            >
              <Image
                src={logo.src}
                alt={`${logo.id} Logo`}
                width={128}
                height={128}
                objectFit="contain"
                className="rounded"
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
        }
      `}</style>
    </div>
  );
};

export default Partners;
