export default function StatusCard({ title, value, status }) {
  const color = status === 'Connected' ? 'text-green-600' : status === 'Connecting' ? 'text-yellow-600' : 'text-red-600';
  return (
    <div className="bg-white shadow-md rounded-md p-4 w-full sm:w-64">
      <div className="text-sm text-gray-500">{title}</div>
      <div className={`mt-2 text-lg font-semibold ${color}`}>{value}</div>
    </div>
  );
}
