"use client";

import React, { FC, ReactNode, useEffect } from "react";

interface PopupProps {
  isVisible: boolean;
  onClose: () => void;
  children?: ReactNode;
}

const Popup: FC<PopupProps> = ({ isVisible, onClose, children }) => {
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      <div
        className="
          relative bg-white rounded-lg shadow-lg p-4 sm:p-6
          w-full
          max-w-auto sm:max-w-[80%] md:max-w-3xl lg:max-w-5xl 
          max-h-full overflow-auto
        "
      >
        <button
          className="absolute top-4 right-4 text-gray-700 hover:text-red-500 transition-colors text-xl sm:text-2xl"
          onClick={onClose}
        >
          ✖
        </button>
        {children}
      </div>
    </div>
  );
};

export default Popup;
