import { motion } from 'framer-motion'

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(180deg,#f0fbf6,white)]">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y:0, opacity:1 }} className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <form className="space-y-3">
          <input className="w-full border rounded px-3 py-2" placeholder="Email" />
          <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" />
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">Roles: Admin, Nurse, Staff</div>
            <button className="px-4 py-2 rounded bg-pastelgreen">Sign in</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
