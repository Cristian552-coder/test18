import clsx from "clsx";
import React from "react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
};

export const Button: React.FC<Props> = ({
  children, onClick, variant="primary", size="md", className="", type="button"
}) => {
  const v = variant === "primary"
    ? "bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white hover:from-indigo-500 hover:to-fuchsia-500"
    : variant === "secondary"
    ? "bg-slate-900 text-white hover:bg-slate-800"
    : "bg-slate-100 text-slate-800 hover:bg-slate-200";

  const s = size === "sm" ? "px-3 py-1.5 text-sm" : size === "lg" ? "px-5 py-2.5 text-base" : "px-4 py-2 text-sm";

  return (
    <button
      type={type}
      onClick={onClick}
      className={clsx("rounded-xl transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/10", v, s, className)}
    >
      {children}
    </button>
  );
};

export default Button;
