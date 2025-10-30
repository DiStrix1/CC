import Layout from '../components/Layout'
import SummaryCard from '../components/SummaryCard'
import { UsageLine, StockBar } from '../components/Charts'
import { motion } from 'framer-motion'

const sampleItems = [
  { name: 'Paracetamol', qty: 12, category: 'Medicine', expires: '2026-01-10' },
  { name: 'Bandages', qty: 5, category: 'Supplies', expires: '2027-03-01' },
]

export default function Dashboard() {
  return (
    <Layout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard title="Total Items" value={sampleItems.length} hint="Across categories" />
          <SummaryCard title="Low Stock" value={1} hint="Items below threshold" />
          <SummaryCard title="Expiring Soon" value={0} hint="Next 30 days" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Monthly Usage</h3>
            <UsageLine data={[{month:'Jan',usage:40},{month:'Feb',usage:30},{month:'Mar',usage:50}]} />
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Current Stock</h3>
            <StockBar data={[{name:'Paracetamol',qty:12},{name:'Bandages',qty:5}]} />
          </div>
        </div>
      </motion.div>
    </Layout>
  )
}
