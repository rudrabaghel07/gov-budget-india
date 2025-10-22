export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-600 via-white to-green-600 mt-12 border-t-4 border-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
        <p className="text-gray-800 font-semibold">
          भारत सरकार बजट पारदर्शिता पोर्टल | Government of India Budget Transparency Portal
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Data Source: Ministry of Finance, Government of India | Union Budget 2024-25
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Built with React + Vite + Recharts | Updated in Real-time
        </p>
      </div>
    </footer>
  );
}
