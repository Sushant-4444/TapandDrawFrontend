import React, { useEffect, useState } from "react";
import API from "../api/AxiosInstance.js";
import { useSelector } from "react-redux";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [productNames, setProductNames] = useState({});
  const userId = useSelector((state) => state.user.userId);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      setError("");
      try {
        const res = await API.get(`/orders/find/${userId}`);
        setOrders(res.data || []);
        // Collect all unique productIds from all orders
        const productIds = Array.from(
          new Set(
            (res.data || []).flatMap(order =>
              order.products?.map(item => item.productId)
            )
          )
        );
        // Fetch product details for all productIds
        const names = {};
        await Promise.all(
          productIds.map(async (id) => {
            try {
              const prodRes = await API.get(`/products/find/${id}`);
              names[id] = prodRes.data.title || prodRes.data.name || id;
            } catch {
              names[id] = id;
            }
          })
        );
        setProductNames(names);
      } catch (err) {
        setError("Failed to fetch orders.");
      }
      setLoading(false);
    }
    if (userId) fetchOrders();
    else setLoading(false);
  }, [userId]);

  return (
    <div className="max-w-4xl mx-auto p-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">Your Orders</h1>
      {loading && <div className="text-center text-gray-500">Loading...</div>}
      {error && <div className="text-center text-red-600">{error}</div>}
      {!loading && !error && orders.length === 0 && (
        <div className="text-center text-gray-500">No orders found.</div>
      )}
      {!loading && !error && orders.length > 0 && (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="border rounded-lg p-4 shadow bg-white">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="font-semibold">Order ID:</span> {order._id}
                </div>
                <div>
                  <span className="font-semibold">Status:</span>{" "}
                  <span className="text-blue-700">{order.status || "Processing"}</span>
                </div>
              </div>
              <div className="mb-2">
                <span className="font-semibold">Placed On:</span>{" "}
                {order.createdAt ? new Date(order.createdAt).toLocaleString() : "N/A"}
              </div>
              <div>
                <span className="font-semibold">Items:</span>
                <ul className="list-disc ml-6">
                  {order.products?.map((item, idx) => (
                    <li key={idx}>
                      {productNames[item.productId] || item.productId}
                      {item.variantId && <span> (Variant: {item.variantId})</span>}
                      {item.quantity && <span> x {item.quantity}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-2">
                <span className="font-semibold">Total:</span>{" "}
                <span className="text-green-700">INR {order.amount?.toFixed(2) || "N/A"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}