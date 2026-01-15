"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const router = useRouter();
  const [buyer, setBuyer] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");
    const buyerData = localStorage.getItem("buyer");

    if (!token || !buyerData) {
      router.replace("/login");
    } else {
      setBuyer(JSON.parse(buyerData));
    }

    setIsChecking(false);
  }, [router]);

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("buyer");

    // 🔹 trigger event global supaya Header langsung update
    window.dispatchEvent(new Event("buyer:logout"));

    // 🔹 tampilkan notifikasi logout
    toast.success("Berhasil logout!");

    router.replace("/login");
  };

  if (isChecking) return <p className="text-center mt-10">Loading...</p>;
  if (!buyer) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Halo, {buyer.name}!</h1>
        <p><strong>Email:</strong> {buyer.email}</p>
        {buyer.phone && <p><strong>No HP:</strong> {buyer.phone}</p>}

        <div className="mt-6 flex flex-col gap-3">
          <Button variant="default" onClick={() => router.push("/")}>
            Kembali ke Beranda
          </Button>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
