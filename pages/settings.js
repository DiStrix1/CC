import Layout from '../components/Layout'

export default function Settings() {
  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-4">Settings</h2>
      <div className="bg-white p-4 rounded shadow space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">Theme</div>
            <div className="text-sm text-gray-500">Light / Dark toggle</div>
          </div>
          <button className="px-3 py-2 rounded border">Toggle</button>
        </div>

        <div>
          <h3 className="font-semibold">Help & Support</h3>
          <p className="text-sm text-gray-500">Contact: support@oldagehome.org</p>
        </div>
      </div>
    </Layout>
  )
}
