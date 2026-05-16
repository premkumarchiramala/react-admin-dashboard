// src/components/OrdersTable.jsx

const orders = [
  {
    id: 1,
    customer: 'Shiva',
    product: 'Laptop',
    amount: '$1200',
  },
  {
    id: 2,
    customer: 'Anvesh',
    product: 'Phone',
    amount: '$800',
  },
  {
    id: 3,
    customer: 'Balu',
    product: 'Camera',
    amount: '$2100',
  },
  {
    id: 4,
    customer: 'ram',
    product: 'Bike',
    amount: '$3000',
  },
  {
    id: 5,
    customer: 'sidda',
    product: 'Speaker',
    amount: '$100',
  }
]

function OrdersTable() {
  return (
    <div className="table-container">
      <h2>Recent Orders</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.product}</td>
              <td>{order.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default OrdersTable