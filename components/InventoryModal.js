import { motion } from 'framer-motion'

export default function InventoryModal({ open, onClose, item }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-lg p-6 w-[90%] max-w-md z-10"
      >
        <h3 className="text-lg font-semibold">{item ? 'Edit' : 'Add'} Item</h3>
        <form className="mt-4 space-y-3">
          <input className="w-full border rounded px-3 py-2" placeholder="Name" />
          <div className="flex gap-2">
            <input className="flex-1 border rounded px-3 py-2" placeholder="Category" />
            <input className="w-32 border rounded px-3 py-2" placeholder="Qty" />
          </div>
          <div className="flex gap-2">
            <input type="date" className="flex-1 border rounded px-3 py-2" />
            <select className="w-40 border rounded px-3 py-2">
              <option>Unit</option>
              <option>Box</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <button type="button" className="px-4 py-2 rounded border" onClick={onClose}>Cancel</button>
            <button className="px-4 py-2 rounded bg-pastelgreen">Save</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
