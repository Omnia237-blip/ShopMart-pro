import { getOrdersAction } from "./_action/getOrders.action"

export default async function OrdersPage() {

  const orders = await getOrdersAction()

  const ordersList = orders?.data || []

  if (ordersList.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <h2>No Orders Found 😢</h2>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order: any) => (
          <div
            key={order._id}
            className="border rounded-xl p-5 shadow-sm"
          >
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">
                Order #{order._id}
              </h3>

              <span className="text-green-600 font-medium">
                {order.isPaid ? "Paid" : "Not Paid"}
              </span>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              Total Price: {order.totalOrderPrice} EGP
            </p>

            <div className="space-y-3">
              {order.cartItems.map((item: any) => (
                <div
                  key={item._id}
                  className="flex gap-4 items-center"
                >
                  <img
                    src={item.product.imageCover}
                    className="w-16 h-16 rounded"
                  />

                  <div>
                    <p className="font-medium">
                      {item.product.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.count}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
