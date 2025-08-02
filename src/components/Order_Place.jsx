// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { clearCart } from '../redux/slices/cartSlice';
// import API from '../api/AxiosInstance.js';
// import { useNavigate } from 'react-router-dom';

// const PlaceOrderPage = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [address, setAddress] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [cartItems, setCartItems] = useState([]);
//   const [detailedCart, setDetailedCart] = useState([]);
//   const [total, setTotal] = useState(0);

//   const UserId= useSelector((state) => state.user.userId);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // Fetch cart from API
//   useEffect(() => {
//     async function fetchCart() {
//       if (!UserId) return;
//       try {
//         const res = await API.get(`/carts/find/${UserId}`);
//         setCartItems(res.data?.products || []);

//       } catch (err) {
//         setCartItems([]);
//       }
//     }
//     fetchCart();
//   }, [UserId]);

//   // Fetch product details for summary
//   useEffect(() => {
//     async function fetchDetails() {
//       if (!cartItems.length) {
//         setDetailedCart([]);
//         setTotal(0);
//         return;
//       }
//       try {
//         const details = await Promise.all(
//           cartItems.map(async (item) => {
//             const res = await API.get(`/products/find/${item.productId}`);
//             const product = res.data;
//             let variant = null;
//             if (item.variantId && Array.isArray(product.variants)) {
//               variant = product.variants.find(
//                 v => String(v.variantId) === String(item.variantId)
//               );
//             }
//             const price = variant ? variant.price : product.price;
//             return {
//               ...item,
//               name: product.title || product.name,
//               image: variant?.image || product.images?.[0] || "",
//               price,
//             };
//           })
//         );
//         setDetailedCart(details);
//         setTotal(details.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0));
//       } catch (err) {
//         setDetailedCart([]);
//         setTotal(0);
//       }
//     }
//     fetchDetails();
//   }, [cartItems]);

//   const handlePlaceOrder = async () => {
//     if (!name || !phone || !address) {
//       alert("Please fill all address fields");
//       return;
//     }
//     if (!/^[6-9]\d{9}$/.test(phone)) {
//       alert("Enter a valid Indian phone number");
//       return;
//     }
//     const payload = {
//       products: cartItems.map(item => ({
//         productId: item.productId,
//         variantId: item.variantId,
//         quantity: item.quantity || 1,
//       })),
//       address: {
//         name,
//         phone,
//         fullAddress: address,
//       },
//     };
//     try {
//       setLoading(true);
//       const res = await API.post(`/orders/${UserId}`, payload);
//       alert("Order placed successfully!");
//       dispatch(clearCart());
//       navigate('/orders');
//     } catch (err) {
//       console.error("Order failed");
//       alert("Failed to place order");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 max-w-md mx-auto">
//       <h2 className="text-xl font-bold mb-4">Place Your Order</h2>
//       {/* Product Summary */}
//       <div className="mb-4 bg-white rounded shadow p-3">
//         <h3 className="font-semibold mb-2">Order Summary</h3>
//         {detailedCart.length === 0 ? (
//           <div className="text-gray-500">Your cart is empty.</div>
//         ) : (
//           <ul>
//             {detailedCart.map(item => (
//               <li key={item.productId + (item.variantId || "")} className="flex items-center mb-2">
//                 <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded mr-2" />
//                 <div className="flex-1">
//                   <div className="font-medium">{item.name}</div>
//                   <div className="text-xs text-gray-500">
//                     Qty: {item.quantity} &nbsp;|&nbsp; ₹{item.price} each
//                   </div>
//                 </div>
//                 <div className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</div>
//               </li>
//             ))}
//           </ul>
//         )}
//         <div className="border-t mt-2 pt-2 flex justify-between font-bold">
//           <span>Total</span>
//           <span>₹{total.toFixed(2)}</span>
//         </div>
//       </div>
//       {/* Address Form */}
//       <input
//         type="text"
//         placeholder="Full Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="tel"
//         placeholder="Phone Number"
//         value={phone}
//         onChange={(e) => setPhone(e.target.value)}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="text"
//         placeholder="Pincode"
//         value={address.pincode || ""}
//         onChange={e => setAddress(addr => ({ ...addr, pincode: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="text"
//         placeholder="State"
//         value={address.state || ""}
//         onChange={e => setAddress(addr => ({ ...addr, state: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="text"
//         placeholder="Building Number"
//         value={address.buildingNumber || ""}
//         onChange={e => setAddress(addr => ({ ...addr, buildingNumber: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="text"
//         placeholder="Landmark"
//         value={address.landmark || ""}
//         onChange={e => setAddress(addr => ({ ...addr, landmark: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//       />
//       <input
//         type="text"
//         placeholder="Address Line 1"
//         value={address.addressLine1 || ""}
//         onChange={e => setAddress(addr => ({ ...addr, addressLine1: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//         required
//       />
//       <input
//         type="text"
//         placeholder="Address Line 2"
//         value={address.addressLine2 || ""}
//         onChange={e => setAddress(addr => ({ ...addr, addressLine2: e.target.value }))}
//         className="w-full p-2 mb-2 border rounded"
//       />
//       <button
//         onClick={handlePlaceOrder}
//         className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
//         disabled={loading}
//       >
//         {loading ? 'Placing Order...' : 'Place Order'}
//       </button>
//     </div>
//   );
// };

// export default PlaceOrderPage;



import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// import { clearCart } from '../redux/slices/cartSlice';
import API from '../api/AxiosInstance.js';
import { useNavigate } from 'react-router-dom';

const PlaceOrderPage = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState({});
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [detailedCart, setDetailedCart] = useState([]);
  const [total, setTotal] = useState(0);
  // const coupon = useSelector((state) => state.coupon?.coupon?.code || {});
  const coupon= useSelector((state) => state.coupon?.coupon?.code || "");
  const discount = useSelector((state) => state.coupon?.coupon?.discount || 0);



  const UserId = useSelector((state) => state.user.userId);
  // const dispatch = useDispatch();
  // const navigate = useNavigate();

  // Fetch cart from API
  useEffect(() => {
    async function fetchCart() {
      if (!UserId) return;
      try {
        const res = await API.get(`/carts/find/${UserId}`);
        setCartItems(res.data?.products || []);
      } catch (err) {
        setCartItems([]);
      }
    }
    fetchCart();
  }, [UserId]);

  // Fetch product details for summary
  useEffect(() => {
    async function fetchDetails() {
      if (!cartItems.length) {
        setDetailedCart([]);
        setTotal(0);
        return;
      }
      try {
        const details = await Promise.all(
          cartItems.map(async (item) => {
            const res = await API.get(`/products/find/${item.productId}`);
            const product = res.data;
            let variant = null;
            if (item.variantId && Array.isArray(product.variants)) {
              variant = product.variants.find(
                v => String(v.variantId) === String(item.variantId)
              );
            }
            const price = variant ? variant.price : product.price;
            return {
              ...item,
              name: product.title || product.name,
              image: variant?.image || product.images?.[0] || "",
              price,
            };
          })
        );
        setDetailedCart(details);
        setTotal(details.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0));

      } catch (err) {
        setDetailedCart([]);
        setTotal(0);
      }
    }
    fetchDetails();
  }, [cartItems]);

  const handlePaymentInitiate = async () => {
    if (!name || !phone || !address || !address.pincode || !address.state || !address.buildingNumber || !address.addressLine1) {
      alert("Please fill all required address fields");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Enter a valid Indian phone number");
      return;
    }

    const payload = {
      userId: UserId,
      cartItems: cartItems.map(item => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity || 1,
      })),
      amount: total-discount,
      address: {
        name,
        phone,
        fullAddress:address,
      },
      couponCode: coupon , // Include coupon code if available
    };

    try {
      setLoading(true);
      const res = await API.post(`/payment/initiate/${UserId}`, payload);
      window.location.href = res.data.redirectUrl;
    } catch (err) {
      console.error("Payment initiation failed");
      alert("Failed to initiate payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Place Your Order</h2>
      {/* Product Summary */}
      <div className="mb-4 bg-white rounded shadow p-3">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        {detailedCart.length === 0 ? (
          <div className="text-gray-500">Your cart is empty.</div>
        ) : (
          <ul>
            {detailedCart.map(item => (
              <li key={item.productId + (item.variantId || "")} className="flex items-center mb-2">
                <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded mr-2" />
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-gray-500">
                    Qty: {item.quantity} &nbsp;|&nbsp; ₹{item.price} each
                  </div>
                </div>
                <div className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</div>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t mt-2 pt-2 flex flex-col gap-1 font-bold">
          <div className="flex justify-between">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600 font-semibold">
              <span>Discount</span>
              <span>- ₹{((discount)).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>To Pay</span>
            <span>
              ₹{(discount > 0 ? (total - discount) : total).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      {/* Address Form */}
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Pincode"
        value={address.pincode || ""}
        onChange={e => setAddress(addr => ({ ...addr, pincode: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="State"
        value={address.state || ""}
        onChange={e => setAddress(addr => ({ ...addr, state: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Building Number"
        value={address.buildingNumber || ""}
        onChange={e => setAddress(addr => ({ ...addr, buildingNumber: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Landmark"
        value={address.landmark || ""}
        onChange={e => setAddress(addr => ({ ...addr, landmark: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
      />
      <input
        type="text"
        placeholder="Address Line 1"
        value={address.addressLine1 || ""}
        onChange={e => setAddress(addr => ({ ...addr, addressLine1: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
        required
      />
      <input
        type="text"
        placeholder="Address Line 2"
        value={address.addressLine2 || ""}
        onChange={e => setAddress(addr => ({ ...addr, addressLine2: e.target.value }))}
        className="w-full p-2 mb-2 border rounded"
      />
      <button
        onClick={handlePaymentInitiate}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        disabled={loading}
      >
        {loading ? 'Redirecting to Payment...' : 'Pay Now with PhonePe'}
      </button>
    </div>
  );
};

export default PlaceOrderPage;
