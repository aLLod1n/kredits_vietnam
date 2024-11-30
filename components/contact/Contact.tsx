import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <div className="flex flex-col justify-center min-h-screen gap-20">
      <div className="pt-100">
        <div className="max-w-screen-lg mx-auto px-8 xl:px-16 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-[400px] flex flex-col justify-between">
              <div>
                <h1 className="text-5xl font-extrabold text-blue-500 mb-6">
                  Свяжитесь с нами!
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Если у вас есть вопросы или предложения, мы всегда готовы
                  помочь. Напишите нам, и мы ответим в кратчайшие сроки.
                  Zaimyinfo.kz — ваш надежный партнер в выборе лучших займов
                </p>
              </div>
              <div className="max-w-screen-lg flex flex-wrap gap-10 text-lg text-gray-700">
                <button className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-orange-500 transition duration-300">
                  Отправить
                </button>
                <div className="flex items-center space-x-2">
                  <Image
                    src="/assets/fb.jpg"
                    alt="Contact Illustration"
                    // layout="fill"
                    objectFit="cover"
                    width={50}
                    height={50}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Image
                    src="/assets/tl.jpg"
                    alt="Contact Illustration"
                    // layout="fill"
                    objectFit="cover"
                    width={50}
                    height={50}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Image
                    src="/assets/vk.jpg"
                    alt="Contact Illustration"
                    // layout="fill"
                    objectFit="cover"
                    width={50}
                    height={50}
                  />
                </div>
              </div>
            </div>

            <Image
              src="/assets/contact.jpg"
              alt="Contact Illustration"
              // layout="fill"
              objectFit="cover"
              width={600}
              height={400}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
