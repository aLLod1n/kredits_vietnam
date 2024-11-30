"use client";

import React from "react";
import Image from "next/image";

const Partners = () => {
  return (
    <div className="relative w-full bg-gray-50 py-12">
      <h2 className="text-center text-3xl font-extrabold text-gray-600 mb-8">
        Our Partners
      </h2>

      <div className="w-full flex overflow-hidden">
        <div className="flex animate-loop gap-8">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="w-32 h-32 flex-shrink-0 bg-white rounded-lg shadow-md flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Image
                src={`https://s3.eu-north-1.amazonaws.com/str.production/Zaimer_180x72_9124f7f898.svg`} // Replace with actual logo paths
                alt={`Partner Logo ${index + 1}`}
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
        @keyframes loop {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-loop {
          animation: loop 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Partners;
