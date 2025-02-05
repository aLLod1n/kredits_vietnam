import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode | string;
  className?: string;
  onClick?: () => void;
};

const ButtonSecondary: FC<Props> = ({ children, className, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "py-2 px-6 text-white-500 font-bold rounded-lg bg-orange-500 hover:shadow-md transition-all outline-none",
        className
      )}
    >
      {children}
    </button>
  );
};

export default ButtonSecondary;
