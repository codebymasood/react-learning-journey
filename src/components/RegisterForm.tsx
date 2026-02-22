import { useForm, type FieldValues, type SubmitHandler } from "react-hook-form";
import FormInput from "./FormInput";
import FormButton from "./FormButton";

type RegisterFormData = {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  interests: string[];
  password: string;
};

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    formState: { isSubmitting },
  } = useForm<RegisterFormData>();
  const onSubmit: SubmitHandler<RegisterFormData> = (data) => console.log(data);

  return (
    <div
      className="  p-4 
min-h-screen 
flex items-center justify-center 
bg-cover bg-center bg-no-repeat
relative bg-[url('./assets/images/plants-bg.jpg')]
"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className=" relative
w-full max-w-lg
p-10
rounded-3xl
bg-white/20
backdrop-blur-xl
border border-white/30
shadow-2xl
shadow-green-900/30 space-y-6"
      >
        <h2 className="text-gradient bg-gradient-to-r from-green-700 to-emerald-400 bg-clip-text text-transparent text-2xl font-bold text-center mb-6">
          فرم ثبت نام
        </h2>

        {/* نام و نام خانوادگی */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="نام"
            register={register("name", { required: "نام الزامی است" })}
          />

          <FormInput
            label="نام خانوادگی"
            register={register("lastName", {
              required: "نام خانوادگی الزامی است",
            })}
            error={errors.lastName}
          />
        </div>

        {/* ایمیل */}

        <FormInput
          label="ایمیل"
          type="email"
          placeholder="example@gmail.com"
          register={register("email", {
            required: "ایمیل الزامی است",
          })}
          error={errors.email}
        />

        {/* تلفن و سن */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="شماره تماس"
            register={register("phone", {
              required: "شماره تماس الزامی است",
            })}
            error={errors.phone}
          />

          <FormInput
            label="سن"
            type="number"
            register={register("age", {
              required: "سن الزامی است",
              min: { value: 1, message: "سن باید مثبت باشد" },
            })}
            error={errors.age}
          />
        </div>

        {/* جنسیت */}

        <label className="block mb-2 text-sm font-medium">جنسیت</label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="male"
              className="
accent-emerald-500
w-4 h-4
"
              {...register("gender")}
            />
            مرد
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="female"
              className="
accent-emerald-500
w-4 h-4
"
              {...register("gender")}
            />
            زن
          </label>
        </div>

        {/* علاقه مندی ها */}

        <label className="block mb-2 text-sm font-medium">علاقه‌مندی‌ها</label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="sport"
              className="
accent-emerald-500
w-4 h-4
"
              {...register("interests")}
            />
            ورزش
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="music"
              className="
accent-emerald-500
w-4 h-4
"
              {...register("interests")}
            />
            موسیقی
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              value="coding"
              className="
accent-emerald-500
w-4 h-4
"
              {...register("interests")}
            />
            برنامه نویسی
          </label>
        </div>

        {/* پسورد */}

        <FormInput
          label="پسورد"
          type="password"
          register={register("password", {
            required: "رمز عبور الزامی است",
            minLength: {
              value: 6,
              message: "رمز عبور باید حداقل 6 کاراکتر باشد",
            },
          })}
          error={errors.password}
        />

        {/* دکمه */}
        <FormButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "در حال ارسال..." : "ثبت نام"}
        </FormButton>
      </form>
    </div>
  );
};

export default RegisterForm;
