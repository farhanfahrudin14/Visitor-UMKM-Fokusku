"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import SearchPopup from "./search-popup";
import { useFavorites } from "@/lib/favorites-context";
import Cookies from "js-cookie";
import toast, { Toaster } from "react-hot-toast";
import CartIcon from "@/components/cart-icon";


const navItems = [
  { name: "Home", href: "/" },
  { name: "UMKMs", href: "/umkms" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [buyer, setBuyer] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { favorites } = useFavorites();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fungsi cek buyer dari localStorage
  const checkBuyer = () => {
    const token = Cookies.get("token");
    const buyerData = localStorage.getItem("buyer");
    if (token && buyerData) setBuyer(JSON.parse(buyerData));
    else setBuyer(null);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);

    // cek buyer awal
    checkBuyer();

    // close dropdown on outside click
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    // Listen event custom untuk update buyer
    const handleBuyerEvent = () => checkBuyer();
    window.addEventListener("buyer:login", handleBuyerEvent);
    window.addEventListener("buyer:logout", handleBuyerEvent);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("buyer:login", handleBuyerEvent);
      window.removeEventListener("buyer:logout", handleBuyerEvent);
    };
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    localStorage.removeItem("buyer");
    setBuyer(null);
    setDropdownOpen(false);
    toast.success("Berhasil logout!");
    router.push("/"); 

    // trigger event global supaya header lain tahu logout
    window.dispatchEvent(new Event("buyer:logout"));
  };

  return (
    <>
      <Toaster position="top-right" />
      <motion.header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            UMKM Fokusku
          </Link>

          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

         <div className="hidden md:flex items-center space-x-4 relative">
  <Button
    variant="ghost"
    size="icon"
    onClick={() => setIsSearchOpen(true)}
    aria-label="Search"
  >
    <Search className="h-5 w-5" />
  </Button>

  {/* FAVORITES */}
  <Link href="/favorites">
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      aria-label="Favorites"
    >
      <Heart className="h-5 w-5" />
      {favorites.length > 0 && (
        <Badge
          className="absolute -top-2 -right-2 px-1 min-w-[1.25rem] h-5 flex items-center justify-center"
          variant="destructive"
        >
          {favorites.length}
        </Badge>
      )}
    </Button>
  </Link>

  {/* 🛒 CART ICON */}
  <CartIcon />

            {buyer ? (
              <div className="relative" ref={dropdownRef}>
                <Button
                  variant="default"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  Hai, {buyer.name}!
                </Button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-40 bg-background border rounded-md shadow-lg flex flex-col z-50"
                    >
                      <Link
                        href="/dashboard"
                        className="px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm text-red-500 hover:bg-accent hover:text-accent-foreground text-left w-full"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="default">Login</Button>
              </Link>
            )}
          </div>

          {/* Hamburger mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-background border-t"
            >
              <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <Search className="h-5 w-5 mr-2" /> Search UMKMs
                </Button>

                <Link href="/favorites" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full relative">
                    <Heart className="h-5 w-5 mr-2" /> View Favorites
                    {favorites.length > 0 && (
                      <Badge
                        variant="destructive"
                        className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
                      >
                        {favorites.length}
                      </Badge>
                    )}
                  </Button>
                </Link>

                <Link href="/cart" onClick={() => setIsOpen(false)}>
  <Button variant="outline" className="w-full flex items-center justify-center">
    🛒 Keranjang
  </Button>
</Link>


                {buyer ? (
                  <div className="flex flex-col space-y-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="w-full"
                    >
                      <Button variant="default" className="w-full">
                        Dashboard
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      className="w-full"
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <SearchPopup isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      </motion.header>
    </>
  );
}
