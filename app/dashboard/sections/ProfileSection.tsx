"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function ProfileSection() {
  const [profile, setProfile] = useState({
    name: "Farhan Fakhrudin",
    email: "farhan@example.com",
    phone: "08123456789",
    gender: "Laki-laki",
  })

  const handleChange = (key: string, value: string) => {
    setProfile({ ...profile, [key]: value })
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl">
      <h2 className="text-xl font-bold mb-6">Profil Saya</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* FOTO */}
        <div className="flex flex-col items-center">
          <img
            src="https://i.pravatar.cc/150?img=3"
            className="w-32 h-32 rounded-full mb-3"
          />
          <Button variant="outline" size="sm">
            Ganti Foto
          </Button>
        </div>

        {/* FORM */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Nama</Label>
            <Input
              value={profile.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              value={profile.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          <div>
            <Label>No HP</Label>
            <Input
              value={profile.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>

          <div>
            <Label>Jenis Kelamin</Label>
            <select
              value={profile.gender}
              onChange={(e) => handleChange("gender", e.target.value)}
              className="w-full border border-input rounded-md px-3 py-2 text-sm"
            >
              <option value="">Pilih</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          {/* BUTTON FULL WIDTH */}
          <div className="md:col-span-2">
            <Button className="mt-4">Simpan Perubahan</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
