"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import ImageModal from "@/components/image-modal"
import Cookies from "js-cookie"
import toast from "react-hot-toast"

interface ProductCardProps {
  id: string
  name: string
  description: string
  image: string
  price: number
}

export default function ProductCard({
  id,
  name,
  description,
  image,
  price,
}: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalImage, setModalImage] = useState("")

  const openModal = () => {
    setModalImage(image)
    setIsModalOpen(true)
  }

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  // ✅ LOGIC TAMBAH KE KERANJANG
  const handleAddToCart = () => {
    const token = Cookies.get("token")
    const buyer = localStorage.getItem("buyer")

    if (!token || !buyer) {
      toast.error("Silakan login terlebih dahulu")
      return
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]")

    const existing = cart.find((item: any) => item.id === id)

    if (existing) {
      existing.qty += 1
    } else {
      cart.push({
        id,
        name,
        price,
        image,
        qty: 1,
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    toast.success("Produk ditambahkan ke keranjang")

    // trigger update badge cart (opsional)
    window.dispatchEvent(new Event("cart:updated"))
  }

  return (
    <>
      <motion.div
        className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-lg"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="relative">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            width={400}
            height={200}
            className="w-full h-48 object-cover cursor-pointer"
            onClick={openModal}
            unoptimized
          />

          <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition flex items-center justify-center">
            <Button
              variant="secondary"
              size="sm"
              className="opacity-0 hover:opacity-100 transition"
              onClick={openModal}
            >
              View Image
            </Button>
          </div>
        </div>

        <div className="p-4 flex flex-col">
          <h3 className="text-lg font-semibold mb-2">{name}</h3>
          <p className="text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-xl font-bold">
              {formatRupiah(price)}
            </span>

            <Button size="sm" onClick={handleAddToCart}>
              + Keranjang
            </Button>
          </div>
        </div>
      </motion.div>

      {/* MODAL */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        imageSrc={modalImage}
        imageAlt={name}
      />
    </>
  )
}
