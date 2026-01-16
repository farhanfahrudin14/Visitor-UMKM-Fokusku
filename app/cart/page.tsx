"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Keranjang Saya</h1>

      {/* CART EMPTY (sementara) */}
      <div className="border rounded-lg p-6 text-center text-muted-foreground">
        <p className="mb-4">Keranjang kamu masih kosong</p>

        <Link href="/umkms">
          <Button>Belanja Sekarang</Button>
        </Link>
      </div>
    </div>
  );
}
