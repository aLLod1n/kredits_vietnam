"use client";

// import { useParams } from "next/navigation";
// import Image from "next/image";
// import { blogs } from "../../data/blogs";
// import { useFade } from "@/hooks/useFade";

const BlogPost = () => {
  // useFade({ direction: "up", options: [".fade-up"] });
  // const { slug } = useParams(); // Use `useParams` for app directory dynamic routing

  // Find the blog data based on the slug
  // const blog = blogs.find((b) => b.link === slug);

  // if (!blog) {
  //   return (
  //     <div className="text-center mt-20 text-gray-600">
  //       Blog post not found.
  //     </div>
  //   );
  // }

  return (
    <div className="max-w-screen-lg h-[300px] mt-32 px-8 xl:px-16 mx-auto fade-up">
      {/* <header className="mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
          {blog.title}
        </h1>
        <p className="text-sm text-gray-500 italic">
          By <span className="font-medium">{blog.author}</span> | {blog.date}
        </p>
      </header>

      <div className="relative w-full h-80 sm:h-[500px] mb-12">
        <Image
          src={blog.image}
          alt={blog.title}
          layout="fill"
          objectFit="cover"
          className="rounded-lg shadow-lg"
          loading="lazy"
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <article className="prose prose-lg max-w-none text-gray-700">
        <p className="mb-6">{blog.description}</p>
        <h2 className="text-3xl font-semibold text-gray-800 mt-8 mb-4">
          Key Details
        </h2>
        <ul className="list-disc list-inside space-y-3">
          {blog.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      </article>

      <footer className="mt-16 border-t pt-8 text-center">
        <p className="text-gray-500">© 2024 Your Blog. All rights reserved.</p>
      </footer> */}
    </div>
  );
};

export default BlogPost;
