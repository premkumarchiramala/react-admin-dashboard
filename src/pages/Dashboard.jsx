// src/pages/Dashboard.jsx

import Header from '../components/Header'
import StatCard from '../components/StatCard'
import SalesChart from '../components/SalesChart'
import OrdersTable from '../components/OrdersTable'

function Dashboard() {
  return (
    <div>
      <Header title="Dashboard" />

      <div className="stats-grid">
        <StatCard title="Revenue" value="$25,000" />
        <StatCard title="Users" value="12,500" />
        <StatCard title="Orders" value="1,250" />
        <StatCard title="Growth" value="+18%" />
      </div>

      <SalesChart />

      <OrdersTable />
    </div>
  )
}

export default Dashboard