import Layout from '../components/Layout'
import InventoryList from '../components/InventoryList'

const demo = [
  { name: 'Paracetamol', qty: 12, category: 'Medicine', expires: '2026-01-10' },
  { name: 'Bandages', qty: 5, category: 'Supplies', expires: '2027-03-01' },
]

export default function Inventory() {
  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-4">Inventory</h2>
      <InventoryList items={demo} />
    </Layout>
  )
}
