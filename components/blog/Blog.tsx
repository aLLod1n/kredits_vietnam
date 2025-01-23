"use client";

import Link from "next/link";
import Image from "next/image";
import { blogs } from "../../data/blogs";
import { useFade } from "@/hooks/useFade";

const Blog = () => {
  useFade({ direction: "up", options: [".fade-up"] });
  return (
    <div className="max-w-screen-xl mt-24 px-4 sm:px-6 lg:px-8 mx-auto fade-up">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center items-start">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mb-4">
            Добро пожаловать в наш блог — Всё о кредитах и финансах в Казахстане
          </h1>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Читайте полезные статьи о займах, микрокредитах и
            онлайн-кредитовании. Советы, обзоры, сравнения и последние новости
            финансового рынка Казахстана.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <div className="w-full h-64 sm:h-80 lg:h-96 relative">
            <Image
              src="/assets/blog.png"
              alt="Blog Illustration"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
              loading="lazy"
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        style={{ display: "none" }}
      >
        {blogs.map((blog) => (
          <article
            className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            key={blog.link}
          >
            <Link
              href={`/blog/${blog.link}`}
              className="flex-1"
              aria-label={blog.title}
            >
              <div className="relative h-48">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base line-clamp-3">
                  {blog.description}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
