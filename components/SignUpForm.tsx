"use client"

import { motion } from "framer-motion";
import { ArrowRightCircleIcon } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form"

type Inputs = {
  username: string;
  email: string;
  password: string;
}

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <form className="flex flex-col space-y-3" onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="username" className="text-orange-600">Username:</label>
      <input
        type="text"
        placeholder="JohnDoe90"
        {...register("username", { required: "Username is required" })}
        className="border rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none text-sm"
      />
      {errors.username && (
        <p className="text-red-500 text-sm">{errors.username.message}</p>
      )}
      <label htmlFor="email" className="text-orange-600">Email:</label>
      <input
        type="email"
        placeholder="example@email.com"
        {...register("email", { required: "Email is required" })}
        className="border rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none text-sm"
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}
      <label htmlFor="password" className="text-orange-600">Password:</label>
      <input
        type="password"
        placeholder="*******"
        {...register("password", { required: "Password is required" })}
        className="border rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none text-sm"
      />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center gap-2 text-white border bg-orange-600 border-orange-600 rounded-full py-2 px-6 hover:cursor-pointer mt-6 font-bold hover:bg-orange-500 hover:border-orange-500 duration-300"
      >
        Register
        <ArrowRightCircleIcon className="w-5 h-5" />
      </motion.button>
    </form>
  )
}