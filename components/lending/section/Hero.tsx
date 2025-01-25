"use client";

import Image from "next/image";

interface HeroProps {
  img: string;
  alt: string;
  title: string;
  description: string;
}

const Hero = ({ img, alt, title, description }: HeroProps) => {
  return (
    <section
      className="max-w-screen-xl mt-16 lg:mt-20 px-4 sm:px-6 lg:px-8 mx-auto fade-up"
      id="about"
    >
      <div className="flex flex-col-reverse sm:flex-row items-center gap-8">
        <div className="w-full sm:w-1/2 flex flex-col justify-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800 leading-tight">
            {title}
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-4 mb-6">
            {description}
          </p>
        </div>

        <div className="w-full sm:w-1/2">
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[450px]">
            <Image
              src={img}
              alt={alt}
              quality={80}
              fill
              style={{ objectFit: "contain" }}
              loading="lazy"
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
