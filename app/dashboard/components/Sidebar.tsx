"use client"

import { useState } from "react"
import {
  User,
  MapPin,
  Lock,
  Package,
  ChevronDown,
  ChevronRight,
  X,
  Menu,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { MenuType } from "./DashboardLayout"
import Cookies from "js-cookie"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

interface Props {
  activeMenu: MenuType
  setActiveMenu: (v: MenuType) => void
  isSidebarOpen: boolean
  setIsSidebarOpen: (v: boolean) => void
}

export default function Sidebar({
  activeMenu,
  setActiveMenu,
  isSidebarOpen,
  setIsSidebarOpen,
}: Props) {
  const [openAccount, setOpenAccount] = useState(true)
  const router = useRouter()

  const handleLogout = () => {
    Cookies.remove("token")
    localStorage.removeItem("buyer")

    toast.success("Berhasil logout!")

    // kasih tau Header supaya update
    window.dispatchEvent(new Event("buyer:logout"))

    setIsSidebarOpen(false)
    router.push("/")
  }

  return (
    <>
      {/* OVERLAY MOBILE */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          bg-white w-64 border-r z-40
          fixed left-0 top-16 h-[calc(100vh-4rem)]
          transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}

          md:relative md:top-0 md:h-screen md:translate-x-0
        `}
      >
        {/* FLEX WRAPPER */}
        <div className="flex flex-col h-full p-4">
          {/* ================= TOP ================= */}
          <div className="flex-1 overflow-y-auto">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold text-lg">Dashboard</span>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden"
              >
                <X />
              </Button>
            </div>

            {/* USER */}
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://i.pravatar.cc/100?img=3"
                className="w-10 h-10 rounded-full"
                alt="User"
              />
              <div>
                <p className="font-semibold">Farhan Fakhrudin</p>
                <p className="text-sm text-gray-500">Ubah Profil</p>
              </div>
            </div>

            {/* AKUN SAYA */}
            <div>
              <button
                onClick={() => setOpenAccount(!openAccount)}
                className="flex items-center justify-between w-full font-semibold mb-2"
              >
                <span className="flex items-center gap-2">
                  <User size={18} /> Akun Saya
                </span>
                {openAccount ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </button>

              {openAccount && (
                <div className="ml-6 space-y-2 text-sm">
                  <MenuItem
                    icon={<User size={16} />}
                    label="Profil"
                    active={activeMenu === "profil"}
                    onClick={() => {
                      setActiveMenu("profil")
                      setIsSidebarOpen(false)
                    }}
                  />
                  <MenuItem
                    icon={<MapPin size={16} />}
                    label="Alamat"
                    active={activeMenu === "alamat"}
                    onClick={() => {
                      setActiveMenu("alamat")
                      setIsSidebarOpen(false)
                    }}
                  />
                  <MenuItem
                    icon={<Lock size={16} />}
                    label="Ubah Password"
                    active={activeMenu === "password"}
                    onClick={() => {
                      setActiveMenu("password")
                      setIsSidebarOpen(false)
                    }}
                  />
                </div>
              )}
            </div>

            {/* PESANAN */}
            <button
              onClick={() => {
                setActiveMenu("pesanan")
                setIsSidebarOpen(false)
              }}
              className={`mt-6 flex items-center gap-2 font-semibold ${
                activeMenu === "pesanan"
                  ? "text-blue-600"
                  : "text-gray-700"
              }`}
            >
              <Package size={18} /> Pesanan Saya
            </button>
          </div>

          {/* ================= LOGOUT ================= */}
          <div className="pt-4 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 font-semibold w-full hover:bg-red-50 p-2 rounded"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

function MenuItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 w-full text-left p-1 rounded ${
        active ? "text-blue-600 font-semibold" : "text-gray-600"
      }`}
    >
      {icon} {label}
    </button>
  )
}
