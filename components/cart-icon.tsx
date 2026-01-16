"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CartIcon() {
  const [count, setCount] = useState(0);

  const updateCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const totalQty = cart.reduce(
      (sum: number, item: any) => sum + item.qty,
      0
    );
    setCount(totalQty);
  };

  useEffect(() => {
    // load pertama
    updateCount();

    // listen event cart berubah
    window.addEventListener("cart:updated", updateCount);

    return () => {
      window.removeEventListener("cart:updated", updateCount);
    };
  }, []);

  return (
    <Link href="/cart">
      <Button variant="ghost" size="icon" className="relative">
        <ShoppingCart className="h-5 w-5" />

        {count > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 px-1 min-w-[1.25rem] h-5 flex items-center justify-center"
          >
            {count}
          </Badge>
        )}
      </Button>
    </Link>
  );
}
