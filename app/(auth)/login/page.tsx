"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginBuyerPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      // ===============================
      // 1️⃣ DATA DUMMY LOGIN (HAPUS ATAU COMMENT INI KALAU API SUDAH ADA)
      // ===============================
      
      const dummyBuyer = {
        name: "Farhan Fakhrudin",
        email: data.email,
        phone: "08123456789",
        token: "dummy-token-123",
      };
      localStorage.setItem("buyer", JSON.stringify(dummyBuyer));
      Cookies.set("token", dummyBuyer.token, { expires: 7 });
      window.dispatchEvent(new Event("buyer:login")); // supaya header update
      toast.success(`Berhasil login! Hai, ${dummyBuyer.name}!`);
      router.push("/");
      setIsLoading(false);
      return;
      

      // ===============================
      // 2️⃣ LOGIN PAKAI API (UNCOMMENT INI KALAU API SUDAH ADA)
      // ===============================
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/buyer/login`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login gagal. Coba lagi.");
      }

      // Simpan token dan data buyer
      Cookies.set("token", result.token, { expires: 7 });
      localStorage.setItem("buyer", JSON.stringify(result.buyer));
      window.dispatchEvent(new Event("buyer:login")); // supaya header update
      toast.success(`Berhasil login! Hai, ${result.buyer.name}!`);

      router.push("/"); // redirect ke dashboard
    } catch (error: any) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login Pembeli</CardTitle>
          <CardDescription>
            Masukkan email dan password untuk mengakses akun pembeli Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          {errorMessage && (
            <p className="text-sm text-red-500 text-center mb-2">{errorMessage}</p>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register("email", { required: "Email wajib diisi" })}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="relative">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                {...register("password", { required: "Password wajib diisi" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[70%] transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div className="text-right">
              <Link href="/forgot-password" className="text-sm text-blue-600 hover:underline">
                Lupa Password?
              </Link>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="text-center mt-4">
            Belum punya akun?{" "}
            <Link href="/register" className="underline text-primary hover:text-blue-600">
              Daftar sekarang
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
