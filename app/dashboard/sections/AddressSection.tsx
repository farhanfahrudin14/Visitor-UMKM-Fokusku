"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Address {
  id: number
  name: string
  phone: string
  province: string
  city: string
  district: string
  village: string
  tag: string
  detail: string
}

export default function AddressSection() {
  const [showForm, setShowForm] = useState(false)
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      name: "Farhan Fakhrudin",
      phone: "08123456789",
      province: "Jawa Tengah",
      city: "Banyumas",
      district: "Kembaran",
      village: "Dukuhwaluh",
      tag: "Rumah",
      detail: "Jl. Contoh No.123 RT 01/RW 02",
    },
  ])

  const [form, setForm] = useState<Omit<Address, "id">>({
    name: "",
    phone: "",
    province: "",
    city: "",
    district: "",
    village: "",
    tag: "",
    detail: "",
  })

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm({ ...form, [key]: value })
  }

  const handleSubmit = () => {
    setAddresses([
      ...addresses,
      { id: Date.now(), ...form },
    ])

    setForm({
      name: "",
      phone: "",
      province: "",
      city: "",
      district: "",
      village: "",
      tag: "",
      detail: "",
    })

    setShowForm(false)
  }

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    )
  }

  const handleDeleteSelected = () => {
    setAddresses(addresses.filter(a => !selectedIds.includes(a.id)))
    setSelectedIds([])
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Alamat Saya</h2>

        <div className="flex gap-2">
          {selectedIds.length > 0 && (
            <Button
              variant="destructive"
              onClick={handleDeleteSelected}
            >
              Hapus Terpilih ({selectedIds.length})
            </Button>
          )}

          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Tutup Form" : "+ Tambah Alamat"}
          </Button>
        </div>
      </div>

      {/* LIST ALAMAT */}
      <div className="space-y-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`border p-4 rounded flex gap-3 ${
              selectedIds.includes(addr.id)
                ? "border-red-500 bg-red-50"
                : ""
            }`}
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(addr.id)}
              onChange={() => toggleSelect(addr.id)}
              className="mt-1"
            />

            <div>
              <p className="font-semibold">
                {addr.name} ({addr.phone})
              </p>
              <p className="text-sm text-gray-500">{addr.tag}</p>
              <p className="text-sm">
                {addr.detail}, {addr.village}, {addr.district},{" "}
                {addr.city}, {addr.province}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* FORM TAMBAH ALAMAT */}
      {showForm && (
        <div className="border rounded p-6 bg-gray-50">
          <h3 className="font-semibold mb-4">
            Tambah Alamat Baru
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ["name", "Nama Lengkap"],
              ["phone", "Nomor Telepon"],
              ["province", "Provinsi"],
              ["city", "Kabupaten / Kota"],
              ["district", "Kecamatan"],
              ["village", "Desa / Kelurahan"],
              ["tag", "Tandai Sebagai (Rumah/Kantor)"],
            ].map(([key, label]) => (
              <div key={key}>
                <Label>{label}</Label>
                <Input
                  value={(form as any)[key]}
                  onChange={(e) =>
                    handleChange(key as any, e.target.value)
                  }
                />
              </div>
            ))}

            <div className="md:col-span-2">
              <Label>Detail Alamat</Label>
              <Input
                value={form.detail}
                onChange={(e) =>
                  handleChange("detail", e.target.value)
                }
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                Batal
              </Button>
              <Button onClick={handleSubmit}>
                Simpan Alamat
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
