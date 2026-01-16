"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import ImageModal from "@/components/image-modal";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}

export default function ProductCard({
  id,
  name,
  description,
  image,
  price,
}: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");
  const [qty, setQty] = useState(1); // ✅ JUMLAH PORSI

  const openModal = () => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);

  // ✅ TAMBAH KE KERANJANG DENGAN QTY
  const handleAddToCart = () => {
    const token = Cookies.get("token");
    const buyer = localStorage.getItem("buyer");

    if (!token || !buyer) {
      toast.error("Silakan login terlebih dahulu");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existing = cart.find((item: any) => item.id === id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id,
        name,
        price,
        image,
        qty,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success(`Ditambahkan ${qty} item ke keranjang`);

    setQty(1); // reset
    window.dispatchEvent(new Event("cart:updated"));
  };

  return (
    <>
      <motion.div
        className="bg-card rounded-lg overflow-hidden shadow-lg"
        whileHover={{ scale: 1.03 }}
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
        </div>

        <div className="p-4 flex flex-col">
          <h3 className="text-lg font-semibold mb-1">{name}</h3>
          <p className="text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>

          <span className="text-xl font-bold mb-3">
            {formatRupiah(price)}
          </span>

          {/* ✅ QTY + BUTTON */}
          <div className="flex items-center gap-2 mt-auto">
            <div className="flex items-center border rounded">
              <button
                className="px-3 py-1 text-lg"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="px-3">{qty}</span>
              <button
                className="px-3 py-1 text-lg"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>

            <Button size="sm" onClick={handleAddToCart}>
              + Keranjang
            </Button>
          </div>
        </div>
      </motion.div>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        imageSrc={modalImage}
        imageAlt={name}
      />
    </>
  );
}
