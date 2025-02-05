import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode | string;
  className?: string;
  onClick?: () => void;
};

const ButtonPrimary: FC<Props> = ({ children, className, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "py-3 lg:py-4 px-8 lg:px-12 text-white-500 font-bold rounded-lg bg-orange-500 hover:shadow-orange-md transition-all outline-none whitespace-nowrap",
        className
      )}
    >
      {children}
    </button>
  );
};

export default ButtonPrimary;
