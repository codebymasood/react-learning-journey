import type { ReactNode } from "react";

interface Props {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";
  size?: "sm" | "md" | "lg";
  children?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  disabled = false,
}: Props) {
  const variants = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white shadow-blue-300",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white shadow-gray-300",
    success: "bg-green-500 hover:bg-green-600 text-white shadow-green-300",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-red-300",
    warning: "bg-yellow-400 hover:bg-yellow-500 text-black shadow-yellow-300",
    info: "bg-cyan-500 hover:bg-cyan-600 text-white shadow-cyan-300",
    light: "bg-gray-200 hover:bg-gray-300 text-black shadow-gray-300",
    dark: "bg-black hover:bg-gray-800 text-white shadow-gray-500",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-7 py-3 text-lg",
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded-xl
        font-semibold
        transition-all duration-300 ease-in-out
        hover:scale-105
        active:scale-95
        shadow-md hover:shadow-lg
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
    >
      {children ?? variant.charAt(0).toUpperCase() + variant.slice(1)}
    </button>
  );
}

export default Button;
