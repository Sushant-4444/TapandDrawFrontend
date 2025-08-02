// import React, { useState, useEffect } from "react";
// import { FaTrash } from "react-icons/fa";
// import API from "../api/AxiosInstance.js";
// // import { useSelector } from "react-redux";
// import { updateQuantity,removeFromCart,clearCart } from "../redux/slices/cartSlice.js";
// import { useDispatch, useSelector } from "react-redux"; // Import useDispatch from react-redux 

// export default function Cart() {
//   const [items, setItems] = useState([]);
//   const [coupon, setCoupon] = useState("");
//   const dispatchEvent = useDispatch();
//   const userId = useSelector((state) => state.user.userId);
  
//   useEffect(() => {
//     // handleClearCart(); 
//     async function fetchCart() {
//       try {
//         const res = await API.get(`/carts/find/${userId}`);
//         const cartProducts = Array.isArray(res.data?.products) ? res.data.products : [];

//         // Fetch product and variant details for each cart item
//         const detailedItems = await Promise.all(
//           cartProducts.map(async (cartItem) => {
//             try {
//               const productRes = await API.get(`/products/find/${cartItem.productId}`);
//               const product = productRes.data;
//               let variant = null;
//               if (cartItem.variantId && Array.isArray(product.variants)) {
//                 variant = product.variants.find(v =>
//                   v.variantId === cartItem.variantId || v.variantId === cartItem.variantId
//                 );
//               }
//               return {
//                 productId: cartItem.productId,
//                 variantId: cartItem.variantId,
//                 name: product.title,
//                 description: product.description,
//                 price: variant ? variant.price : product.price,
//                 originalPrice: variant ? variant.originalPrice : product.originalPrice,
//                 quantity: cartItem.quantity,
//                 color: variant ? variant.color : undefined,
//                 size: variant ? variant.size : undefined,
//                 image: variant?.image || product.images?.[0] || "",
//               };
//             } catch (err) {
//               // If product fetch fails, skip this item

//               return null;
//             }
//           })
//         );
//         setItems(detailedItems.filter(Boolean));
//       } catch (err) {
//         setItems([]);
//       }
//     }
//     if (userId) fetchCart();
//   }, [userId]);

//    const cart=useSelector((state) => state.cart.products);

//   const cartProductsredux = cart.map((item) => ({
//         productId: item.productId,
//         variantId: item.variantId,
//         quantity: item.quantity,
//     })); 

//    const updateBackendWithItems = async (updatedItems) => {
//   const products = updatedItems.map(item => ({
//     productId: item.productId,
//     variantId: item.variantId,
//     quantity: item.quantity,
//   }));
//   try {
//     const cart = await API.get(`/carts/find/${userId}`);
//     if (cart.status !== 200) {
//       await API.post(`/carts/${userId}`, {
//         userId,
//         products,
//       });
//     } else {
//       await API.put(`/carts/${userId}`, {
//         userId,
//         products,
//       });
//     }
//   } catch (err) {
//     console.error("Failed to update cart in backend");
//   }
// };
//  const HandleupdateQuantity = async (productId, variantId, delta) => {
//   const item = items.find(
//     i => i.productId === productId && i.variantId === variantId
//   );
//   if (!item) return;
//   const newQuantity = Math.max(1, (item.quantity || 1) + delta);

//   // Optimistically update local state
//   const updatedItems = items.map(i =>
//     i.productId === productId && i.variantId === variantId
//       ? { ...i, quantity: newQuantity }
//       : i
//   );
//   setItems(updatedItems);

//   // Update Redux state if you use it
//   dispatchEvent(updateQuantity({ productId, variantId, quantity: newQuantity }));

//   // Update backend with the latest local items
//   await updateBackendWithItems(updatedItems);
// };

//  const handleRemoveItem = async (productId, variantId) => {
//   // Update local state
//   const updatedItems = items.filter(
//     item => !(item.productId === productId && item.variantId === variantId)
//   );
//   setItems(updatedItems);

//   // Update Redux state if you use it
//   dispatchEvent(
//     removeFromCart({ productId, variantId })
//   );

//   // Update backend with the latest local items
//   await updateBackendWithItems(updatedItems);
// };

//   const total = items.reduce(
//     (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
//     0
//   );
//   const delivery = 0;
//   const discount = 100;
//   const subtotal = total + delivery - discount;

//   return (
//     <div className="p-2 sm:p-4 md:p-6 min-h-screen flex flex-col items-center">
//       <h1 className="text-xl sm:text-2xl font-semibold mb-4 text-center">
//         Shopping cart <span className="text-sm text-gray-500">({items.length} Items)</span>
//       </h1>
//       <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-3 gap-4 md:gap-6">
//         <div className="lg:col-span-2">
//           <div className="rounded-xl shadow p-2 sm:p-4">
//             <div className="hidden sm:grid grid-cols-6 font-semibold border-b pb-2">
//               <div className="col-span-2">Product</div>
//               <div>Price</div>
//               <div>Original</div>
//               <div>Quantity</div>
//               <div>Remove</div>
//             </div>
//             {items.length === 0 ? (
//               <div className="py-8 text-center text-gray-500">Your cart is empty.</div>
//             ) : (
//               items.map(item => (
//                 <div
//                   key={item.productId + (item.variantId || "")}
//                   className="grid grid-cols-2 sm:grid-cols-6 items-center py-3 border-b gap-2"
//                 >
//                   <div className="col-span-2 flex items-center gap-3">
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-12 h-12 object-cover rounded"
//                     />
//                     <div>
//                       <p className="font-medium text-sm sm:text-base">{item.name}</p>
//                       {/* <p className="text-xs sm:text-sm text-gray-500">{item.description}</p> */}
//                       {item.color && <span className="text-xs mr-2">Color: {item.color}</span>}
//                       {item.size && <span className="text-xs">Size: {item.size}</span>}
//                     </div>
//                   </div>
//                   <div className="hidden sm:block">
//                     INR {(item.price || 0).toFixed(2)}
//                   </div>
//                   <div className="hidden sm:block text-gray-400 line-through">
//                     INR {item.variantId && item.price !== undefined && item.price !== null
//                       ? (() => {
//                           // Try to get original price from variant or product
//                           const original = item.originalPrice !== undefined
//                             ? item.originalPrice
//                             : item.price;
//                           return (original || 0).toFixed(2);
//                         })()
//                       : (item.price || 0).toFixed(2)
//                     }
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => HandleupdateQuantity(item.productId,item.variantId, -1)}
//                       className="px-2 py-1 rounded"
//                     >-</button>
//                     <span>{item.quantity || 1}</span>
//                     <button
//                       onClick={() => HandleupdateQuantity(item.productId,item.variantId, 1)}
//                       className="px-2 py-1 rounded"
//                     >+</button>
//                   </div>
//                   <div>
//                     <button onClick={() => handleRemoveItem(item.productId,item.variantId)} className="text-red-500">
//                       <FaTrash />
//                     </button>
//                   </div>
//                   {/* Show price below product on mobile */}
//                   <div className="sm:hidden col-span-2 text-xs text-gray-700 mt-1">
//                     Price: INR {(item.price || 0).toFixed(2)}
//                     {item.originalPrice && (
//                       <span className="ml-2 text-gray-400 line-through">
//                         INR {(item.originalPrice || 0).toFixed(2)}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         <div className="flex flex-col gap-4 mt-4 lg:mt-0">
//           <div className="p-3 sm:p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-2">Apply Coupon</h2>
//             <input
//               value={coupon}
//               onChange={e => setCoupon(e.target.value)}
//               placeholder="Coupon code"
//               className="w-full border p-2 rounded mb-2"
//             />
//             <button className="w-full bg-blue-500 text-white py-2 rounded">Apply</button>
//           </div>
//           <div className="p-3 sm:p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-2">Total</h2>
//             <div className="flex justify-between py-1 text-sm"><span>Total</span><span>INR {total.toFixed(2)}</span></div>
//             <div className="flex justify-between py-1 text-sm"><span>Delivery</span><span>INR {delivery.toFixed(2)}</span></div>
//             <div className="flex justify-between py-1 text-sm"><span>Discount</span><span>-INR {discount.toFixed(2)}</span></div>
//             <div className="flex justify-between font-semibold py-2 border-t mt-2 text-base"><span>Subtotal</span><span>INR {subtotal.toFixed(2)}</span></div>
//             <button onClick={()=>{ window.location.href= "/placeorder"}} className="w-full bg-blue-600 text-white py-2 rounded mt-4">Checkout</button>
//             <div className="text-sm text-gray-500 mt-2">We Accept:</div>
//             <div className="flex gap-2 mt-1 flex-wrap">
//               <div className="bg-gray-200 px-3 py-1 rounded">PayPal</div>
//               <div className="bg-gray-200 px-3 py-1 rounded">VISA</div>
//               <div className="bg-gray-200 px-3 py-1 rounded">MasterCard</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import { FaTrash } from "react-icons/fa";
// import API from "../api/AxiosInstance.js";
// import { updateQuantity, removeFromCart } from "../redux/slices/cartSlice.js";
// import { useDispatch, useSelector } from "react-redux";

// export default function Cart() {
//   const [items, setItems] = useState([]);
//   const [coupon, setCoupon] = useState("");
//   const [outOfStockItems, setOutOfStockItems] = useState([]);
//   const [hasOutOfStock, setHasOutOfStock] = useState(false);
//   // const [couponCode, setCouponCode] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [error, setError] = useState("");
//   const dispatchEvent = useDispatch();
//   const userId = useSelector((state) => state.user.userId);

//   useEffect(() => {
//     async function fetchCart() {
//       try {
//         const res = await API.get(`/carts/find/${userId}`);
//         // Handle 206 Partial Content (out of stock)
//         if (
//           res.status === 206 &&
//           res.data &&
//           (res.data.cart || res.data.outOfStockItems)
//         ) {
//           const { cart, outOfStockItems } = res.data;
//           const cartProducts = Array.isArray(cart?.products) ? cart.products : [];
//           const detailedItems = await Promise.all(
//             cartProducts.map(async (cartItem) => {
//               try {
//                 const productRes = await API.get(`/products/find/${cartItem.productId}`);
//                 const product = productRes.data;
//                 let variant = null;
//                 if (cartItem.variantId && Array.isArray(product.variants)) {
//                   variant = product.variants.find(
//                     v => v.variantId === cartItem.variantId
//                   );
//                 }
//                 return {
//                   productId: cartItem.productId,
//                   variantId: cartItem.variantId,
//                   name: product.title,
//                   description: product.description,
//                   price: variant ? variant.price : product.price,
//                   originalPrice: variant ? variant.originalPrice : product.originalPrice,
//                   quantity: cartItem.quantity,
//                   color: variant ? variant.color : undefined,
//                   size: variant ? variant.size : undefined,
//                   image: variant?.image || product.images?.[0] || "",
//                 };
//               } catch {
//                 return null;
//               }
//             })
//           );
//           setItems(detailedItems.filter(Boolean));
//           setOutOfStockItems(outOfStockItems || []);
//           setHasOutOfStock(true);
//           setErrorMsg("Some products are out of stock. Please remove them to proceed.");
//         } else {
//           // Normal cart
//           const cartProducts = Array.isArray(res.data?.products) ? res.data.products : [];
//           const detailedItems = await Promise.all(
//             cartProducts.map(async (cartItem) => {
//               try {
//                 const productRes = await API.get(`/products/find/${cartItem.productId}`);
//                 const product = productRes.data;
//                 let variant = null;
//                 if (cartItem.variantId && Array.isArray(product.variants)) {
//                   variant = product.variants.find(
//                     v => v.variantId === cartItem.variantId
//                   );
//                 }
//                 return {
//                   productId: cartItem.productId,
//                   variantId: cartItem.variantId,
//                   name: product.title,
//                   description: product.description,
//                   price: variant ? variant.price : product.price,
//                   originalPrice: variant ? variant.originalPrice : product.originalPrice,
//                   quantity: cartItem.quantity,
//                   color: variant ? variant.color : undefined,
//                   size: variant ? variant.size : undefined,
//                   image: variant?.image || product.images?.[0] || "",
//                 };
//               } catch {
//                 return null;
//               }
//             })
//           );
//           setItems(detailedItems.filter(Boolean));
//           setOutOfStockItems([]);
//           setHasOutOfStock(false);
//           setErrorMsg("");
//         }
//       } catch (err) {
//         setItems([]);
//         setOutOfStockItems([]);
//         setHasOutOfStock(false);
//         setErrorMsg("Failed to fetch cart.");
//       }
//     }
//     if (userId) fetchCart();
//   }, [userId]);

//   const updateBackendWithItems = async (updatedItems) => {
//   const products = updatedItems.map(item => ({
//     productId: item.productId,
//     variantId: item.variantId,
//     quantity: item.quantity,
//   }));
//   try {
//     const cart = await API.get(`/carts/find/${userId}`);

//     if (cart.status !== 200 && cart.status !== 206) {
//       const res=await API.post(`/carts/${userId}`, {
//         userId,
//         products,
//       });

//     } else {
//       await API.put(`/carts/${userId}`, {
//         userId,
//         products,
//       });
//     }
//   } catch (err) {
//     console.error("Failed to update cart in backend:");
//   }
// };

//   const applyCoupon = async () => {
//   try {
//     const res = await API.post("/coupon/validate", {
//       code: coupon,
//       userId: userId,
//       cartTotal: total
//     });

//     if (res.data.valid) {
//       setDiscount(res.data.discount);
//       setCoupon(true);
//       setError("");
//     } else {
//       setDiscount(0);
//       setCoupon(false);
//       setError(res.data.message);
//     }
//   } catch (err) {
//     console.error("Error validating coupon");
//     setError("Error validating coupon");
//   }
// };

//   const HandleupdateQuantity = async (productId, variantId, delta) => {
//     const item = items.find(
//       i => i.productId === productId && i.variantId === variantId
//     );
//     if (!item) return;
//     const newQuantity = Math.max(1, (item.quantity || 1) + delta);

//     // Optimistically update local state
//     const updatedItems = items.map(i =>
//       i.productId === productId && i.variantId === variantId
//         ? { ...i, quantity: newQuantity }
//         : i
//     );
//     setItems(updatedItems);

//     dispatchEvent(updateQuantity({ productId, variantId, quantity: newQuantity }));

//     await updateBackendWithItems(updatedItems);
//   };

//   const handleRemoveItem = async (productId, variantId) => {
//     const updatedItems = items.filter(
//       item => !(item.productId === productId && item.variantId === variantId)
//     );
//     setItems(updatedItems);

//     dispatchEvent(removeFromCart({ productId, variantId }));
//     if (updatedItems.length === 0) {
//       setHasOutOfStock(false);
//       setErrorMsg("Your cart is empty.");
//     }
//     if (outOfStockItems.some(o => o.productId === productId && o.variantId === variantId)) {
//       setOutOfStockItems(outOfStockItems.filter(o => !(o.productId === productId && o.variantId === variantId)));
//       if (outOfStockItems.length === 0) {
//         setHasOutOfStock(false);
//         setErrorMsg("");
//       }
//     }


//     await updateBackendWithItems(updatedItems);
    
//   };

//   const total = items.reduce(
//     (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
//     0
//   );
//   const delivery = 0;
//   const subtotal = total + delivery - discount;

//   return (
//     <div className="p-2 sm:p-4 md:p-6 min-h-screen flex flex-col items-center">
//       <h1 className="text-xl sm:text-2xl font-semibold mb-4 text-center">
//         Shopping cart <span className="text-sm text-gray-500">({items.length} Items)</span>
//       </h1>
//       {errorMsg && (
//         <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
//           {errorMsg}
//         </div>
//       )}

//       <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-3 gap-4 md:gap-6">
//         <div className="lg:col-span-2">
//           <div className="rounded-xl shadow p-2 sm:p-4">
//             <div className="hidden sm:grid grid-cols-6 font-semibold border-b pb-2">
//               <div className="col-span-2">Product</div>
//               <div>Price</div>
//               <div>Original</div>
//               <div>Quantity</div>
//               <div>Remove</div>
//             </div>
//             {items.length === 0 ? (
//               <div className="py-8 text-center text-gray-500">Your cart is empty.</div>
//             ) : (
//               items.map(item => (
//                 <div
//                   key={item.productId + (item.variantId || "")}
//                   className="grid grid-cols-2 sm:grid-cols-6 items-center py-3 border-b gap-2"
//                 >
//                   <div className="col-span-2 flex items-center gap-3">
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-12 h-12 object-cover rounded"
//                     />
//                     <div>
//                       <p className="font-medium text-sm sm:text-base">{item.name}</p>
//                       {item.color && <span className="text-xs mr-2">Color: {item.color}</span>}
//                       {item.size && <span className="text-xs">Size: {item.size}</span>}
//                       {hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId) && (
//                         <span className="block text-xs text-red-600 font-semibold">Out of Stock</span>
//                       )}
//                     </div>
//                   </div>
//                   <div className="hidden sm:block">
//                     INR {(item.price || 0).toFixed(2)}
//                   </div>
//                   <div className="hidden sm:block text-gray-400 line-through">
//                     INR {item.variantId && item.price !== undefined && item.price !== null
//                       ? (() => {
//                           const original = item.originalPrice !== undefined
//                             ? item.originalPrice
//                             : item.price;
//                           return (original || 0).toFixed(2);
//                         })()
//                       : (item.price || 0).toFixed(2)
//                     }
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => HandleupdateQuantity(item.productId, item.variantId, -1)}
//                       className="px-2 py-1 rounded"
//                       disabled={hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId)}
//                     >-</button>
//                     <span>{item.quantity || 1}</span>
//                     <button
//                       onClick={() => HandleupdateQuantity(item.productId, item.variantId, 1)}
//                       className="px-2 py-1 rounded"
//                       disabled={hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId)}
//                     >+</button>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => handleRemoveItem(item.productId, item.variantId)}
//                       className="text-red-500"
//                     >
//                       <FaTrash />
//                     </button>
//                   </div>
//                   <div className="sm:hidden col-span-2 text-xs text-gray-700 mt-1">
//                     Price: INR {(item.price || 0).toFixed(2)}
//                     {item.originalPrice && (
//                       <span className="ml-2 text-gray-400 line-through">
//                         INR {(item.originalPrice || 0).toFixed(2)}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         <div className="flex flex-col gap-4 mt-4 lg:mt-0">
//           <div className="p-3 sm:p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-2">Apply Coupon</h2>
//             <input
//               value={coupon}
//               onChange={e => setCoupon(e.target.value)}
//               placeholder="Coupon code"
//               className="w-full border p-2 rounded mb-2"
//             />
//             <button className="w-full bg-[#091b4e] text-white py-2 rounded disabled:cursor-not-allowed" 
//             disabled={items.length === 0}
//             onClick={applyCoupon}
//             >Apply</button>
//           </div>
//           <div className="p-3 sm:p-4 rounded-xl shadow">
//             <h2 className="font-semibold mb-2">Total</h2>
//             <div className="flex justify-between py-1 text-sm"><span>Total</span><span>INR {total.toFixed(2)}</span></div>
//             <div className="flex justify-between py-1 text-sm"><span>Delivery</span><span>INR {delivery.toFixed(2)}</span></div>
//             <div className="flex justify-between py-1 text-sm"><span>Discount</span><span>-INR {discount.toFixed(2)}</span></div>
//             <div className="flex justify-between font-semibold py-2 border-t mt-2 text-base"><span>Subtotal</span><span>INR {subtotal.toFixed(2)}</span></div>
//             <button
//               onClick={() => { window.location.href = "/placeorder" }}
//               className="w-full bg-[#091b4e] text-white py-2 rounded mt-4 disabled:cursor-not-allowed"
//               disabled={hasOutOfStock || items.length === 0}
//               title={hasOutOfStock ? "Remove out of stock products to proceed" : ""}
//             >
//               Checkout
//             </button>
//             {/* <div className="text-sm text-gray-500 mt-2">We Accept:</div>
//             <div className="flex gap-2 mt-1 flex-wrap">
//               <div className="bg-gray-200 px-3 py-1 rounded">UPI</div>
//               <div className="bg-gray-200 px-3 py-1 rounded">PHONEPAY</div>
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import API from "../api/AxiosInstance.js";
import { updateQuantity, removeFromCart } from "../redux/slices/cartSlice.js";
import{setCoupons} from "../redux/slices/couponSlice.js";
import { useDispatch, useSelector } from "react-redux";

export default function Cart() {
  const [items, setItems] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [outOfStockItems, setOutOfStockItems] = useState([]);
  const [hasOutOfStock, setHasOutOfStock] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [error, setError] = useState("");
  const dispatchEvent = useDispatch();
  const userId = useSelector((state) => state.user.userId);

  useEffect(() => {
    async function fetchCart() {
      try {
        const res = await API.get(`/carts/find/${userId}`);
        if (
          res.status === 206 &&
          res.data &&
          (res.data.cart || res.data.outOfStockItems)
        ) {
          const { cart, outOfStockItems } = res.data;
          const cartProducts = Array.isArray(cart?.products) ? cart.products : [];
          const detailedItems = await Promise.all(
            cartProducts.map(async (cartItem) => {
              try {
                const productRes = await API.get(`/products/find/${cartItem.productId}`);
                const product = productRes.data;
                let variant = null;
                if (cartItem.variantId && Array.isArray(product.variants)) {
                  variant = product.variants.find(
                    v => v.variantId === cartItem.variantId
                  );
                }
                return {
                  productId: cartItem.productId,
                  variantId: cartItem.variantId,
                  name: product.title,
                  description: product.description,
                  price: variant ? variant.price : product.price,
                  originalPrice: variant ? variant.originalPrice : product.originalPrice,
                  quantity: cartItem.quantity,
                  color: variant ? variant.color : undefined,
                  size: variant ? variant.size : undefined,
                  image: variant?.image || product.images?.[0] || "",
                };
              } catch {
                return null;
              }
            })
          );
          setItems(detailedItems.filter(Boolean));
          setOutOfStockItems(outOfStockItems || []);
          setHasOutOfStock(true);
          setErrorMsg("Some products are out of stock. Please remove them to proceed.");
        } else {
          const cartProducts = Array.isArray(res.data?.products) ? res.data.products : [];
          const detailedItems = await Promise.all(
            cartProducts.map(async (cartItem) => {
              try {
                const productRes = await API.get(`/products/find/${cartItem.productId}`);
                const product = productRes.data;
                let variant = null;
                if (cartItem.variantId && Array.isArray(product.variants)) {
                  variant = product.variants.find(
                    v => v.variantId === cartItem.variantId
                  );
                }
                return {
                  productId: cartItem.productId,
                  variantId: cartItem.variantId,
                  name: product.title,
                  description: product.description,
                  price: variant ? variant.price : product.price,
                  originalPrice: variant ? variant.originalPrice : product.originalPrice,
                  quantity: cartItem.quantity,
                  color: variant ? variant.color : undefined,
                  size: variant ? variant.size : undefined,
                  image: variant?.image || product.images?.[0] || "",
                };
              } catch {
                return null;
              }
            })
          );
          setItems(detailedItems.filter(Boolean));
          setOutOfStockItems([]);
          setHasOutOfStock(false);
          setErrorMsg("");
        }
      } catch (err) {
        setItems([]);
        setOutOfStockItems([]);
        setHasOutOfStock(false);
        setErrorMsg("Failed to fetch cart.");
      }
    }
    if (userId) fetchCart();
  }, [userId]);

  const updateBackendWithItems = async (updatedItems) => {
    const products = updatedItems.map(item => ({
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
    }));
    try {
      const cart = await API.get(`/carts/find/${userId}`);
      if (cart.status !== 200 && cart.status !== 206) {
        await API.post(`/carts/${userId}`, {
          userId,
          products,
        });
      } else {
        await API.put(`/carts/${userId}`, {
          userId,
          products,
        });
      }
    } catch (err) {
      console.error("Failed to update cart in backend");
    }
  };

  const applyCoupon = async () => {
    try {
      const res = await API.post("/coupon/validate", {
        code: coupon,
        userId: userId,
        cartTotal: total
      });

      if (res.data.valid) {
        setDiscount(res.data.discount);
        setCoupon(true);
        dispatchEvent(setCoupons(res.data));
        setError("");
      } else {
        setDiscount(0);
        setCoupon(false);
        dispatchEvent(setCoupons({}));
        setError(res.data.message);
      }
    } catch (err) {
      dispatchEvent(setCoupons({}));
      setError("Error validating coupon");
    }
  };

  const HandleupdateQuantity = async (productId, variantId, delta) => {
    const item = items.find(
      i => i.productId === productId && i.variantId === variantId
    );
    if (!item) return;
    const newQuantity = Math.max(1, (item.quantity || 1) + delta);

    const updatedItems = items.map(i =>
      i.productId === productId && i.variantId === variantId
        ? { ...i, quantity: newQuantity }
        : i
    );
    setItems(updatedItems);

    dispatchEvent(updateQuantity({ productId, variantId, quantity: newQuantity }));

    await updateBackendWithItems(updatedItems);
  };

  const handleRemoveItem = async (productId, variantId) => {
    const updatedItems = items.filter(
      item => !(item.productId === productId && item.variantId === variantId)
    );
    setItems(updatedItems);

    dispatchEvent(removeFromCart({ productId, variantId }));
    if (updatedItems.length === 0) {
      setHasOutOfStock(false);
      setErrorMsg("Your cart is empty.");
    }
    if (outOfStockItems.some(o => o.productId === productId && o.variantId === variantId)) {
      setOutOfStockItems(outOfStockItems.filter(o => !(o.productId === productId && o.variantId === variantId)));
      if (outOfStockItems.length === 0) {
        setHasOutOfStock(false);
        setErrorMsg("");
      }
    }

    await updateBackendWithItems(updatedItems);
  };

  const total = items.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );
  const delivery = 0;
  const subtotal = total + delivery - discount;

  return (
    <div className="p-2 sm:p-4 md:p-6 min-h-screen flex flex-col items-center">
      <h1 className="text-xl sm:text-2xl font-semibold mb-4 text-center">
        Shopping cart <span className="text-sm text-gray-500">({items.length} Items)</span>
      </h1>
      {errorMsg && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {errorMsg}
        </div>
      )}

      <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-xl shadow p-2 sm:p-4">
            <div className="hidden sm:grid grid-cols-6 font-semibold border-b pb-2">
              <div className="col-span-2">Product</div>
              <div>Price</div>
              <div>Original</div>
              <div>Quantity</div>
              <div>Remove</div>
            </div>
            {items.length === 0 ? (
              <div className="py-8 text-center text-gray-500">Your cart is empty.</div>
            ) : (
              items.map(item => (
                <div
                  key={item.productId + (item.variantId || "")}
                  className="grid grid-cols-2 sm:grid-cols-6 items-center py-3 border-b gap-2"
                >
                  <div className="col-span-2 flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium text-sm sm:text-base">{item.name}</p>
                      {item.color && <span className="text-xs mr-2">Color: {item.color}</span>}
                      {item.size && <span className="text-xs">Size: {item.size}</span>}
                      {hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId) && (
                        <span className="block text-xs text-red-600 font-semibold">Out of Stock</span>
                      )}
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    INR {(item.price || 0).toFixed(2)}
                  </div>
                  <div className="hidden sm:block text-gray-400 line-through">
                    INR {item.variantId && item.price !== undefined && item.price !== null
                      ? (() => {
                          const original = item.originalPrice !== undefined
                            ? item.originalPrice
                            : item.price;
                          return (original || 0).toFixed(2);
                        })()
                      : (item.price || 0).toFixed(2)
                    }
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => HandleupdateQuantity(item.productId, item.variantId, -1)}
                      className="px-2 py-1 rounded"
                      disabled={hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId)}
                    >-</button>
                    <span>{item.quantity || 1}</span>
                    <button
                      onClick={() => HandleupdateQuantity(item.productId, item.variantId, 1)}
                      className="px-2 py-1 rounded"
                      disabled={hasOutOfStock && outOfStockItems.some(o => o.productId === item.productId && o.variantId === item.variantId)}
                    >+</button>
                  </div>
                  <div>
                    <button
                      onClick={() => handleRemoveItem(item.productId, item.variantId)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  </div>
                  <div className="sm:hidden col-span-2 text-xs text-gray-700 mt-1">
                    Price: INR {(item.price || 0).toFixed(2)}
                    {item.originalPrice && (
                      <span className="ml-2 text-gray-400 line-through">
                        INR {(item.originalPrice || 0).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-4 lg:mt-0">
          {/* Coupon UI */}
          <div className="p-3 sm:p-4 rounded-xl shadow bg-gradient-to-br from-[#f8fafc] to-[#e0e7ef]">
            <h2 className="font-semibold mb-2 flex items-center gap-2">
              <span role="img" aria-label="ticket">🎟️</span> Apply Coupon
            </h2>
            <div className="flex gap-2 mb-2">
              <input
                value={typeof coupon === "string" ? coupon : ""}
                onChange={e => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 border border-blue-200 focus:border-blue-500 p-2 rounded transition"
                disabled={discount > 0}
              />
              <button
                className={`px-4 py-2 rounded font-semibold transition-colors ${
                  discount > 0
                    ? "bg-green-500 text-white cursor-not-allowed"
                    : "bg-[#091b4e] text-white hover:bg-[#0b225c]"
                }`}
                disabled={items.length === 0 || discount > 0}
                onClick={applyCoupon}
              >
                {discount > 0 ? "Applied" : "Apply"}
              </button>
            </div>
            {error && (
              <div className="text-red-600 text-sm mb-1">{error}</div>
            )}
            {discount > 0 && (
              <div className="text-green-700 text-sm mb-1">
                Coupon applied! You saved INR {discount.toFixed(2)}
              </div>
            )}
            <div className="text-xs text-gray-500">
              {discount > 0
                ? "You can only use one coupon per order."
                : "Have a coupon? Enter it above to get a discount!"}
            </div>
          </div>
          {/* Total UI */}
          <div className="p-3 sm:p-4 rounded-xl shadow bg-white">
            <h2 className="font-semibold mb-2">Total</h2>
            <div className="flex justify-between py-1 text-sm"><span>Total</span><span>INR {total.toFixed(2)}</span></div>
            <div className="flex justify-between py-1 text-sm"><span>Delivery</span><span>INR {delivery.toFixed(2)}</span></div>
            <div className="flex justify-between py-1 text-sm">
              <span>Discount</span>
              <span className={discount > 0 ? "text-green-700 font-semibold" : ""}>
                -INR {discount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between font-semibold py-2 border-t mt-2 text-base">
              <span>Subtotal</span>
              <span>INR {subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={async () => { 
                if(discount > 0){
                }
                else{
                await applyCoupon();
                }
                window.location.href = "/placeorder" }}
              className="w-full bg-[#091b4e] text-white py-2 rounded mt-4 disabled:cursor-not-allowed"
              disabled={hasOutOfStock || items.length === 0}
              title={hasOutOfStock ? "Remove out of stock products to proceed" : ""}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}