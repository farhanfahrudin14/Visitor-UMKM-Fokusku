"use client"

import { useState } from "react"
import Sidebar from "./Sidebar"
import ProfileSection from "../sections/ProfileSection"
import AddressSection from "../sections/AddressSection"
import PasswordSection from "../sections/PasswordSection"
import OrdersSection from "../sections/OrdersSection"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export type MenuType = "profil" | "alamat" | "password" | "pesanan"

export default function DashboardLayout() {
  const [activeMenu, setActiveMenu] = useState<MenuType>("profil")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gray-50 items-start">
      {/* SIDEBAR */}
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* CONTENT */}
      <main className="flex-1 p-6">
        {/* MOBILE HEADER */}
        <div className="md:hidden mb-4">
          <Button
            variant="outline"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {activeMenu === "profil" && <ProfileSection />}
        {activeMenu === "alamat" && <AddressSection />}
        {activeMenu === "password" && <PasswordSection />}
        {activeMenu === "pesanan" && <OrdersSection />}
      </main>
    </div>
  )
}
