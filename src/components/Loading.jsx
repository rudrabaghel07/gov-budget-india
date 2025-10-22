export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" aria-label="Loading" />
        <p className="text-orange-700 font-semibold">Loading data...</p>
      </div>
    </div>
  );
}
