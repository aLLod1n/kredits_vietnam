"use client";

import React from "react";
import Image from "next/image";

const Partners = () => {
  // Array of logos
  const logos = Array.from({ length: 25 }, (_, index) => ({
    id: index + 1,
    src: `https://s3.eu-north-1.amazonaws.com/str.production/Zaimer_180x72_9124f7f898.svg`, // Demo logo
  }));

  return (
    <div className="relative w-full bg-gray-50 py-12 overflow-hidden">
      <h2 className="text-center text-3xl font-extrabold text-gray-600 mb-8">
        Партнерские кредитные компании
      </h2>
      <div className="relative w-full flex items-center overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {logos.concat(logos).map((logo, index) => (
            <div
              key={index}
              className="w-32 h-32 flex-shrink-0 bg-white rounded-lg shadow-md flex items-center justify-center mx-4"
            >
              <Image
                src={logo.src}
                alt={`Partner Logo ${logo.id}`}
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
            transform: translateX(-100%);
          }
        }

        .animate-marquee {
          animation: marquee 70s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Partners;
