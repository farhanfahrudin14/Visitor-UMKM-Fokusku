"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function PasswordSection() {
  return (
    <div className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-bold mb-4">Ubah Password</h2>

      <Input type="password" placeholder="Password lama" className="mb-3" />
      <Input type="password" placeholder="Password baru" className="mb-3" />
      <Input type="password" placeholder="Konfirmasi password" className="mb-4" />

      <Button>Simpan</Button>
    </div>
  )
}
