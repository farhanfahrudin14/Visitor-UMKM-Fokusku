'use client';

import { useEffect, useState } from 'react';

interface Review {
  id: number;
  rating: number;
  comment: string;
  guest_name: string | null;
  created_at: string;
}

interface ReviewListProps {
  umkmId: number;
  refreshFlag?: boolean;
}

export default function ReviewList({ umkmId, refreshFlag }: ReviewListProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterRating, setFilterRating] = useState<number | null>(null); // null = semua
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/reviews?umkm_id=${umkmId}`);
        if (!res.ok) throw new Error('Gagal memuat ulasan');
        const data = await res.json();
        setReviews(data.data || []);
      } catch (err: any) {
        setError(err.message || 'Terjadi kesalahan saat memuat ulasan');
      } finally {
        setLoading(false);
      }
    };

    if (umkmId) {
      fetchReviews();
    }
  }, [umkmId, refreshFlag]);

  // Filter dan urutkan ulasan
  const filteredReviews = reviews
    .filter((r) => (filterRating ? r.rating === filterRating : true))
    .sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return sortOrder === 'latest' ? dateB - dateA : dateA - dateB;
    });

  const totalFiltered = filteredReviews.length;
  const totalStars = filteredReviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalFiltered > 0 ? totalStars / totalFiltered : 0;

  if (loading) return <p>Memuat ulasan...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (reviews.length === 0) return <p>Belum ada ulasan untuk UMKM ini.</p>;

  return (
    <div className="space-y-4 mt-6">
      {/* ⭐ Rata-rata rating */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-yellow-500 text-lg">
            {'★'.repeat(Math.round(averageRating))}
          </span>
          <span className="text-gray-800 font-semibold text-sm">
            {averageRating.toFixed(1)} dari {totalFiltered} ulasan
          </span>
        </div>

        {/* Filter */}
        <div className="flex gap-2 text-sm">
          <select
            value={filterRating ?? ''}
            onChange={(e) =>
              setFilterRating(e.target.value ? Number(e.target.value) : null)
            }
            className="border rounded px-2 py-1"
          >
            <option value="">Semua Bintang</option>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Bintang
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value as 'latest' | 'oldest')
            }
            className="border rounded px-2 py-1"
          >
            <option value="latest">Terbaru</option>
            <option value="oldest">Terlama</option>
          </select>
        </div>
      </div>

      {/* 📝 Daftar ulasan */}
      {filteredReviews.map((review) => (
        <div
          key={review.id}
          className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-semibold text-gray-800 text-sm">
              {review.guest_name || 'Pengguna'}
            </h4>
            <div className="text-yellow-500 text-sm">
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </div>
          </div>
          <p className="text-gray-700 text-sm">{review.comment}</p>
          <p className="text-xs text-gray-400 mt-2">
            {new Date(review.created_at).toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
