import Layout from '../components/Layout'
import AlertList from '../components/AlertList'

const demo = [
  { title: 'Paracetamol stock low', detail: 'Only 12 left' },
  { title: 'Bandages expiring soon', detail: 'Expires in 300 days' },
]

export default function Alerts() {
  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-4">Alerts</h2>
      <AlertList alerts={demo} />
    </Layout>
  )
}
