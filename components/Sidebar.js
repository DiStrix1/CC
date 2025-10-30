import Link from 'next/link'

const nav = [
  ['/', 'Dashboard'],
  ['/inventory', 'Inventory'],
  ['/alerts', 'Alerts'],
  ['/analytics', 'Analytics'],
  ['/settings', 'Settings'],
]

export default function Sidebar() {
  return (
    <aside className="w-64 border-r min-h-[calc(100vh-64px)] hidden md:block bg-white/50 p-4">
      <nav className="space-y-2">
        {nav.map(([href, label]) => (
          <Link key={href} href={href} className="block px-3 py-2 rounded hover:bg-pastelcream transition">{label}</Link>
        ))}
      </nav>
    </aside>
  )
}
