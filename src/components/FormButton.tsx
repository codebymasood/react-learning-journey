import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
  className?: string;
}

const FormButton = ({
  type = "button",
  children,
  disabled = false,
  className = "",
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
      w-full
      py-3
      rounded-xl
      bg-gradient-to-r
      from-emerald-600
      to-green-500
      text-white
      font-semibold
      tracking-wide
      shadow-lg
      shadow-emerald-900/40
      transition-all duration-300
      hover:scale-[1.02]
      hover:shadow-emerald-800/60
      active:scale-95
      disabled:opacity-50
      disabled:cursor-not-allowed
      ${className}
      `}
    >
      {children}
    </button>
  );
};

export default FormButton;
