import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background py-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Tentang Spot Kuliner UMKM Fokusku</h3>
            <p className="text-muted-foreground">
              Temukan dan dukung para pedagang kaki lima lokal di UMKM Fokusku UMP.
              Platform kami menghubungkan Anda dengan beragam kuliner autentik dan
              produk unik dari para pelaku usaha yang penuh semangat di lingkugan Universitas
              Muhammadiyah Purwokerto.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Akses Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              {/* <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li> */}
              <li>
                <Link href="/umkms" className="text-muted-foreground hover:text-primary transition-colors">
                  UMKMs
                </Link>
              </li>
              {/* <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li> */}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Mari terhubung dengan kami</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://x.com/X." className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} UMKM Fokusku. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

