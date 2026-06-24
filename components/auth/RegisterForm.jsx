"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, User, ImageIcon } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import { registerSchema } from "@/lib/validations/auth.schema";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";

export default function RegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      image: "",
      
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const onSubmit = async (data) => {
    console.log("Form Data:", data);
  try {
    const result = await signUp.email({
  name: data.name,
  email: data.email,
  password: data.password,
});

    if (result.error) {
      toast.error(result.error.message);
      return;
    }
router.push("/");
    toast.success(
      "Account Created Successfully"
    );
  } catch (error) {
    console.log(error);
    toast.error("Registration Failed");
  }
};



  return (
    <>
      <h2 className="text-4xl font-bold">Create Account</h2>

      <p className="text-gray-500 mt-2 mb-8">
        Join FitNova today.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          label="Full Name"
          placeholder="Enter your name"
          leftIcon={<User size={18} />}
          {...register("name")}
          error={errors.name?.message}
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          leftIcon={<Mail size={18} />}
          {...register("email")}
          error={errors.email?.message}
        />

   

        

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          leftIcon={<Lock size={18} />}
          rightIcon={
            showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )
          }
          onRightIconClick={() =>
            setShowPassword(!showPassword)
          }
          {...register("password")}
          error={errors.password?.message}
        />

        <Input
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm Password"
          leftIcon={<Lock size={18} />}
          rightIcon={
            showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )
          }
          onRightIconClick={() =>
            setShowConfirmPassword(!showConfirmPassword)
          }
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            {...register("terms")}
          />

          I accept Terms & Conditions
        </label>

        {errors.terms && (
          <p className="text-sm text-red-500">
            {errors.terms.message}
          </p>
        )}

        <Button
          type="submit"
          loading={isSubmitting}
          className="w-full"
        >
          Register
        </Button>
      </form>

      <p className="mt-8 text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-600"
        >
          Login
        </Link>
      </p>
    </>
  );
}