import { useState } from 'react'
import InventoryModal from './InventoryModal'

export default function InventoryList({ items = [] }) {
  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <input placeholder="Search inventory..." className="border rounded px-3 py-2 w-72" />
        <div>
          <button onClick={() => { setEdit(null); setOpen(true) }} className="px-3 py-2 rounded bg-pastelblue">Add Item</button>
        </div>
      </div>
      <div className="space-y-2">
        {items.length === 0 && <div className="text-sm text-gray-500">No items yet — add some.</div>}
        {items.map((it, idx) => (
          <div key={idx} className="p-3 bg-white border rounded flex justify-between items-center">
            <div>
              <div className="font-semibold">{it.name}</div>
              <div className="text-xs text-gray-400">{it.category} • Expires: {it.expires}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm">Qty: <strong>{it.qty}</strong></div>
              <button onClick={() => { setEdit(it); setOpen(true) }} className="px-2 py-1 border rounded">Edit</button>
              <button className="px-2 py-1 rounded bg-red-100 text-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>
      <InventoryModal open={open} onClose={() => setOpen(false)} item={edit} />
    </div>
  )
}
