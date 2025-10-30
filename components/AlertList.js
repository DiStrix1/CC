export default function AlertList({ alerts = [] }) {
  return (
    <div className="space-y-2">
      {alerts.length === 0 && <div className="text-sm text-gray-500">No alerts</div>}
      {alerts.map((a, i) => (
        <div key={i} className="p-3 bg-white border rounded flex justify-between items-center">
          <div>
            <div className="font-semibold">{a.title}</div>
            <div className="text-xs text-gray-400">{a.detail}</div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border">Resolve</button>
          </div>
        </div>
      ))}
    </div>
  )
}
