import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">404</div>
        <h2 className="text-2xl font-bold text-fuchsia-300 mb-4">
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-slate-300/80 mb-6">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-block"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
} 