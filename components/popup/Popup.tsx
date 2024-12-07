"use client"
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
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="absolute inset-0" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-lg p-6 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl">
        <button
          className="absolute top-4 right-4 text-gray-700 hover:text-red-500 transition-colors"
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
