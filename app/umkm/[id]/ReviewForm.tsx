'use client';

import { useState } from 'react';
import axios from 'axios';
import { Star } from 'lucide-react';

interface ReviewFormProps {
  umkmId: number;
  onReviewSubmitted?: () => void;
}

export default function ReviewForm({ umkmId, onReviewSubmitted }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [guestName, setGuestName] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setError('');

    if (rating === 0) {
      setError('Silakan pilih rating terlebih dahulu.');
      return;
    }

    try {
      await axios.post('http://localhost:8000/api/reviews', {
        umkm_id: umkmId,
        rating,
        comment,
        guest_name: guestName,
      });
      setSuccess(true);
      setRating(0);
      setComment('');
      setGuestName('');
      onReviewSubmitted?.();
    } catch (err: any) {
      console.error(err);
      setError('Gagal mengirim ulasan. Silakan coba lagi.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 mt-6 border p-4 rounded-md shadow bg-white"
    >
      <h3 className="text-lg font-semibold">Berikan Ulasan Anda</h3>

      <input
        type="text"
        placeholder="Nama Anda (opsional)"
        value={guestName}
        onChange={(e) => setGuestName(e.target.value)}
        className="w-full border p-2 rounded text-sm"
      />

      {/* ⭐ Rating Bintang */}
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(null)}
            onClick={() => setRating(star)}
            className="focus:outline-none"
          >
            <Star
              className={`w-6 h-6 transition-colors ${
                (hoverRating ?? rating) >= star
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-600">
          {rating > 0 ? `${rating} Bintang` : 'Belum dipilih'}
        </span>
      </div>

      <textarea
        placeholder="Tulis ulasan Anda..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
        className="w-full border p-2 rounded text-sm"
      />

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition"
      >
        Kirim Ulasan
      </button>

      {success && <p className="text-green-600 text-sm">Terima kasih atas ulasan Anda!</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  );
}
