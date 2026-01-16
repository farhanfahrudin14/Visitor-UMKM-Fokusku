"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(data);
  }, []);

  // ✅ KERANJANG KOSONG
  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-4">
        <p className="text-gray-500 text-lg">
          Keranjang masih kosong 🛒
        </p>

        <Link href="/umkms">
          <Button>
            Lihat Produk UMKM
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Keranjang</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 border p-4 rounded mb-4"
        >
          <Image
            src={item.image}
            alt={item.name}
            width={80}
            height={80}
            className="rounded"
            unoptimized
          />

          <div className="flex-1">
            <p className="font-semibold">{item.name}</p>
            <p>Qty: {item.qty}</p>
            <p>Rp {item.price.toLocaleString("id-ID")}</p>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              const updated = cart.filter((c) => c.id !== item.id);
              setCart(updated);
              localStorage.setItem("cart", JSON.stringify(updated));
            }}
          >
            Hapus
          </Button>
        </div>
      ))}
    </div>
  );
}
