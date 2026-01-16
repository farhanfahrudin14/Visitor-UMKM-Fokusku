"use client"

import { ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CartIcon() {
  const [count, setCount] = useState(0)

  const getCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const total = cart.reduce(
      (sum: number, item: any) => sum + item.qty,
      0
    )
    setCount(total)
  }

  useEffect(() => {
    getCartCount()

    // listen update dari ProductCard
    window.addEventListener("cart:updated", getCartCount)
    return () => {
      window.removeEventListener("cart:updated", getCartCount)
    }
  }, [])

  return (
    <Link href="/cart">
      <Button variant="ghost" size="icon" className="relative">
        <ShoppingCart className="w-6 h-6" />

        {count > 0 && (
          <span className="
            absolute -top-1 -right-1
            bg-red-500 text-white text-xs
            w-5 h-5 rounded-full
            flex items-center justify-center
          ">
            {count}
          </span>
        )}
      </Button>
    </Link>
  )
}
