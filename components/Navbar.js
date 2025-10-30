import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white/60 backdrop-blur-md border-b px-6 py-4 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-md w-10 h-10 bg-pastelgreen flex items-center justify-center text-softblue font-bold">OA</div>
        <h1 className="text-lg font-semibold">Old Age Home Inventory</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="px-3 py-2 rounded-md bg-pastelblue hover:scale-105 transition">New Item</button>
        <button className="px-3 py-2 rounded-md border">Profile</button>
      </div>
    </motion.header>
  )
}
