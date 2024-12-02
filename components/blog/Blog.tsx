"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import { blogs } from "../../data/blogs"; // Import your blogs array

const Blog = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div className="max-w-screen-xl mt-24 px-8 xl:px-16 mx-auto">
      {/* Static Title Section */}
      <ScrollAnimationWrapper>
        <motion.div
          className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-8 py-12 sm:py-16"
          variants={scrollAnimation}
        >
          <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1">
            <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-normal mb-6">
              Welcome to Our Blog
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Discover insights, tips, and updates from our team. Explore
              articles tailored to your interests.
            </p>
          </div>
          <div className="flex w-full">
            <motion.div className="h-full w-full" variants={scrollAnimation}>
              <Image
                src="/assets/hero.jpg"
                alt="Blog Illustration"
                quality={100}
                width={600}
                height={400}
                layout="responsive"
                className="rounded-lg shadow-md"
              />
            </motion.div>
          </div>
        </motion.div>
      </ScrollAnimationWrapper>

      {/* Blog List Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {blogs.map((blog) => (
          <ScrollAnimationWrapper key={blog.id}>
            <motion.div
              className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              variants={scrollAnimation}
            >
              <Link href={`/blog/${blog.link}`}>
                <div className="relative h-48">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          </ScrollAnimationWrapper>
        ))}
      </div>
    </div>
  );
};

export default Blog;
