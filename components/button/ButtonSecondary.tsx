import { FC, ReactNode } from "react";

type Props = {
  children: ReactNode | string;
  className?: string;
};

const ButtonSecondary: FC<Props> = ({ children, className }) => {
  return (
    <button
      className={`py-2 px-6 text-white-500 font-bold rounded-lg bg-orange-500 hover:shadow-md transition-all outline-none
        ${className}`}
    >
      {children}
    </button>
  );
};

export default ButtonSecondary;
