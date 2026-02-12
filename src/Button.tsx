import type { ReactNode } from "react";

interface Props {
  btntype:
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";
  children: ReactNode;
}

function Button({ btntype, children }: Props) {
  const variants = {
    primary: "bg-blue-500 hover:bg-blue-700 text-white",
    secondary: "bg-gray-500 hover:bg-gray-700 text-white",
    success: "bg-green-500 hover:bg-green-700 text-white",
    danger: "bg-red-500 hover:bg-red-700 text-white",
    warning: "bg-yellow-400 hover:bg-yellow-500 text-black",
    info: "bg-cyan-500 hover:bg-cyan-700 text-white",
    light: "bg-gray-200 hover:bg-gray-300 text-black",
    dark: "bg-black hover:bg-gray-900 text-white",
  };
  return (
    <>
      <button
        className={`${variants[btntype]} font-bold py-2 px-4 rounded-full sm:rounded-lg`}
      >
        {children ||
          (btntype.charAt(0).toUpperCase() + btntype.slice(1) &&
            btntype.charAt(0).toUpperCase() + btntype.slice(1))}
      </button>
    </>
  );
}

export default Button;
