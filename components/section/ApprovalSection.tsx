"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { getScrollAnimation } from "@/lib/utils";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import Image from "next/image";

const ApprovalSection = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto"
      id="approval"
    >
      <ScrollAnimationWrapper>
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start justify-between lg:space-x-8"
          variants={scrollAnimation}
        >
          {/* Left Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-1/2 mb-8 lg:mb-0">
            <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-6">
              Процент одобренных кредитов
            </h3>
            <Image
              src="/assets/percentage.png"
              width={300}
              height={300}
              alt="Percentage"
              className="mx-auto lg:mx-0"
            />
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-center lg:items-start justify-between text-center lg:text-left lg:pl-8 w-full lg:w-1/2">
            <p className="text-lg text-black-500 mb-8">
              Мы рады сообщить, что <b>75%</b> наших пользователей успешно
              получили одобрение на свои займы. Это означает, что у вас есть
              отличные шансы получить необходимую финансовую поддержку быстро и
              без лишних сложностей!
            </p>
            <div className="grid grid-cols-2 gap-8 w-full">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  75%
                </div>
                <p className="mt-4 text-lg text-black-500 font-medium">
                  Одобренный
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  25%
                </div>
                <p className="mt-4 text-lg text-black-500 font-medium">
                  Отклоненный
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </ScrollAnimationWrapper>
    </div>
  );
};

export default ApprovalSection;
