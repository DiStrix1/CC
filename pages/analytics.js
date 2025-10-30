import Layout from '../components/Layout'
import { UsageLine, CategoryPie } from '../components/Charts'

export default function Analytics() {
  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-4">Analytics</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Usage Trend</h3>
          <UsageLine data={[{month:'Jan',usage:40},{month:'Feb',usage:30},{month:'Mar',usage:50}]} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Category Split</h3>
          <CategoryPie data={[{label:'Medicine',value:40},{label:'Supplies',value:30},{label:'Equipment',value:30}]} />
        </div>
      </div>
    </Layout>
  )
}
