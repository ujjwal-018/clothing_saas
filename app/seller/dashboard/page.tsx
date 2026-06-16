export default function SellerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Seller Dashboard</h1>
        <p className="text-gray-500">
          Welcome back, manage your store from here.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="text-gray-500">Total Products</h3>
          <p className="mt-2 text-3xl font-bold">52</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="text-gray-500">Total Orders</h3>
          <p className="mt-2 text-3xl font-bold">184</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="text-gray-500">Revenue</h3>
          <p className="mt-2 text-3xl font-bold">₹48,250</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h3 className="text-gray-500">Pending Orders</h3>
          <p className="mt-2 text-3xl font-bold">12</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button className="rounded-lg bg-black px-4 py-2 text-white">
            Add Product
          </button>

          <button className="rounded-lg border px-4 py-2">
            Manage Products
          </button>

          <button className="rounded-lg border px-4 py-2">
            View Orders
          </button>

          <button className="rounded-lg border px-4 py-2">
            Analytics
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold">Recent Orders</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="py-3 text-left">Order ID</th>
                <th className="py-3 text-left">Customer</th>
                <th className="py-3 text-left">Amount</th>
                <th className="py-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="py-3">#ORD123</td>
                <td>Rahul</td>
                <td>₹1499</td>
                <td>
                  <span className="rounded bg-yellow-100 px-2 py-1 text-sm">
                    Pending
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3">#ORD124</td>
                <td>Amit</td>
                <td>₹899</td>
                <td>
                  <span className="rounded bg-green-100 px-2 py-1 text-sm">
                    Delivered
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-3">#ORD125</td>
                <td>Rohit</td>
                <td>₹2499</td>
                <td>
                  <span className="rounded bg-blue-100 px-2 py-1 text-sm">
                    Shipped
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Products */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold">Low Stock Alert</h2>

        <div className="space-y-3">
          <div className="flex justify-between border-b pb-3">
            <span>Black Hoodie</span>
            <span className="font-semibold text-red-500">
              2 items left
            </span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span>Oversized T-Shirt</span>
            <span className="font-semibold text-red-500">
              1 item left
            </span>
          </div>

          <div className="flex justify-between">
            <span>Denim Jacket</span>
            <span className="font-semibold text-red-500">
              3 items left
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}