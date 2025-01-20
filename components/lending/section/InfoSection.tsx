"use client";

import React from "react";

interface InfoSectionContent {
  title: string;
  paragraphs: string;
}

interface InfoSectionProps {
  infosection: InfoSectionContent[];
  h2Indices: number[];
}

const InfoSection = ({ infosection, h2Indices }: InfoSectionProps) => {
  return (
    <section
      className="max-w-screen-xl mx-auto mt-12 mb-6 sm:mt-16 sm:mb-16 px-4 sm:px-6 lg:px-16 bg-white  rounded-lg"
      id="info"
    >
      <div className="grid grid-cols-1 gap-8 sm:gap-16">
        {infosection.map((section: InfoSectionContent, index: number) => (
          <div key={index}>
            {h2Indices.includes(index) ? (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4 sm:mb-6">
                {section.title}
              </h2>
            ) : (
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800 mb-4 sm:mb-6">
                {section.title}
              </h3>
            )}

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {section.paragraphs}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoSection;
