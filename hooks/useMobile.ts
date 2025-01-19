import { useState, useEffect } from "react";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640); // Check if the width is less than or equal to 640px (mobile)
    };

    checkMobile(); // Initial check

    // Add event listener to handle resizing
    window.addEventListener("resize", checkMobile);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return isMobile;
};

export default useIsMobile;
