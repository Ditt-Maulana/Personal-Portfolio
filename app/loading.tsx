export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full animate-spin"></div>
        <div className="mt-4 text-center">
          <p className="text-fuchsia-300 text-lg font-medium">Loading...</p>
          <p className="text-slate-400 text-sm">Portfolio Aditya Iman Maulana</p>
        </div>
      </div>
    </div>
  )
} 