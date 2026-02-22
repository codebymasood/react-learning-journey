import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
};

const FormInput = ({
  label,
  type = "text",
  placeholder,
  register,
  error,
}: FormInputProps) => {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-black">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className={`w-full rounded-xl px-4 py-3 bg-white/60 border 
        text-green-900 placeholder-green-700/60
        focus:outline-none focus:ring-2 focus:ring-emerald-400
        focus:border-emerald-400 transition-all duration-300
        ${error ? "border-red-400 ring-red-300" : "border-green-200"}`}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export default FormInput;
