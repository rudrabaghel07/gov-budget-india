export default function EmptyState({ title = 'No data', subtitle = 'Nothing to show right now.' }) {
  return (
    <div className="w-full rounded-lg border-2 border-dashed border-gray-300 p-10 text-center bg-white">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
    </div>
  );
}
