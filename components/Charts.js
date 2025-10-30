import { Line, Bar, Pie } from 'react-chartjs-2'
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

export function UsageLine({ data }) {
  const chartData = {
    labels: data.map(d => d.month),
    datasets: [{
      label: 'Usage',
      data: data.map(d => d.usage),
      backgroundColor: 'rgba(111,164,220,0.2)',
      borderColor: 'rgba(111,164,220,1)'
    }]
  }
  return <Line data={chartData} />
}

export function StockBar({ data }) {
  const chartData = {
    labels: data.map(d => d.name),
    datasets: [{
      label: 'Stock',
      data: data.map(d => d.qty),
      backgroundColor: data.map(() => 'rgba(143, 188, 143, 0.6)')
    }]
  }
  return <Bar data={chartData} />
}

export function CategoryPie({ data }) {
  const chartData = {
    labels: data.map(d => d.label),
    datasets: [{
      data: data.map(d => d.value),
      backgroundColor: ['#CFE8FF', '#DFF7EA', '#FFF7E6', '#9BC4E2']
    }]
  }
  return <Pie data={chartData} />
}
