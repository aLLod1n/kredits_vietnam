"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { getScrollAnimation } from "@/lib/utils";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";

const ApprovalSection = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto text-center"
      id="approval"
    >
      <ScrollAnimationWrapper>
        <motion.div
          className="flex flex-col items-center justify-center"
          variants={scrollAnimation}
        >
          <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-6">
            Процент одобренных кредитов
          </h3>
          <p className="text-lg text-black-500 mb-8">
            Мы рады сообщить, что <b>75%</b> наших пользователей успешно
            получили одобрение на свои займы. Это означает, что у вас есть
            отличные шансы получить необходимую финансовую поддержку быстро и
            без лишних сложностей!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                75%
              </div>
              <p className="mt-4 text-lg text-black-500 font-medium">
                Одобренный
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-red-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                25%
              </div>
              <p className="mt-4 text-lg text-black-500 font-medium">
                Отклоненный
              </p>
            </div>
          </div>
        </motion.div>
      </ScrollAnimationWrapper>
    </div>
  );
};

export default ApprovalSection;
