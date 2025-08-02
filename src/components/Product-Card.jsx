// import React from "react";
// import { useNavigate } from "react-router-dom";

// const ProductCard = ({ ProductCardDetails }) => {
//   const { title, images = [], variants = [], _id } = ProductCardDetails;
//   const navigate = useNavigate();

//   const sellingPrice = variants[0]?.price || 0;
//   const originalPrice = variants[0]?.originalPrice || sellingPrice;
//   // const isOnSale = variants[0]?.isOnSale || false;

//   const handleRedirect = () => {
//     navigate(`/productDetail/${_id}`);
//   };

//   return (
//     <div
//       className="group my-10 flex w-full max-w-xs flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md"
//       onClick={handleRedirect}
//       style={{ cursor: "pointer" }}
//     >
//       <a className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl" href="#">
//         <img
//           className="peer absolute top-0 right-0 h-full w-full object-cover"
//           src={images[0]}
//           alt={title}
//         />
//         {images[1] && (
//           <img
//             className="peer absolute top-0 -right-96 h-full w-full object-cover transition-all delay-100 duration-1000 hover:right-0 peer-hover:right-0"
//             src={images[1]}
//             alt={`${title} - alternate`}
//           />
//         )}
//       </a>

//       <div className="mt-4 px-5 pb-5">
//         <a href="#">
//           <h5 className="text-xl tracking-tight text-slate-900">{title}</h5>
//         </a>
//         <div className="mt-2 mb-5 flex items-center justify-between">
//           <p>
//             <span className="text-3xl font-bold text-slate-900">${sellingPrice}</span>
//             {originalPrice > sellingPrice && (
//               <span className="ml-2 text-lg text-gray-400 line-through">${originalPrice}</span>
//             )}
//           </p>
//         </div>
//         <a
//           href="#"
//           className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="mr-2 h-6 w-6"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth="2"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
//             />
//           </svg>
//           Add to cart
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;




// import { useNavigate } from "react-router-dom"

// const ProductCard = ({ ProductCardDetails }) => {
//   const { title, images = [], variants = [], _id } = ProductCardDetails
//   const navigate = useNavigate()

//   const sellingPrice = variants[0]?.price || 0
//   const originalPrice = variants[0]?.originalPrice || sellingPrice
//   const isOnSale = originalPrice > sellingPrice
//   const discountPercentage = isOnSale ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100) : 0

//   const handleRedirect = () => {
//     navigate(`/productDetail/${_id}`)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     // Add to cart logic here

//   }

//   const handleWishlist = (e) => {
//     e.stopPropagation()
//     // Wishlist logic here
//   }

//   return (
//     <div className="group relative w-full max-w-sm mx-auto bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden transform hover:-translate-y-1">
//       {/* Sale Badge */}
//       {isOnSale && (
//         <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
//           -{discountPercentage}% OFF
//         </div>
//       )}

//       {/* Wishlist Button */}
//       <button
//         onClick={handleWishlist}
//         className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-50 hover:scale-110"
//       >
//         <svg
//           className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="2"
//             d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
//           />
//         </svg>
//       </button>

//       {/* Image Container */}
//       <div className="relative h-72 overflow-hidden rounded-t-2xl bg-gray-100 cursor-pointer" onClick={handleRedirect}>
//         <img
//           className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//           src={images[0] || "/placeholder.svg?height=300&width=300"}
//           alt={title}
//           onError={(e) => {
//             e.target.src = "/placeholder.svg?height=300&width=300"
//           }}
//         />

//         {/* Second Image Hover Effect */}
//         {images[1] && (
//           <img
//             className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 transform scale-110 group-hover:scale-100"
//             src={images[1] || "/placeholder.svg"}
//             alt={`${title} - alternate`}
//             onError={(e) => {
//               e.target.style.display = "none"
//             }}
//           />
//         )}

//         {/* Quick View Overlay */}
//         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//           <button
//             onClick={handleRedirect}
//             className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
//           >
//             Quick View
//           </button>
//         </div>
//       </div>

//       {/* Content Section */}
//       <div className="p-6">
//         {/* Product Title */}
//         <div className="cursor-pointer mb-3" onClick={handleRedirect}>
//           <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
//             {title}
//           </h3>
//         </div>

//         {/* Rating Stars */}
//         <div className="flex items-center mb-3">
//           <div className="flex text-yellow-400">
//             {[...Array(5)].map((_, i) => (
//               <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
//                 <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
//               </svg>
//             ))}
//           </div>
//           <span className="ml-2 text-sm text-gray-500">(4.5)</span>
//         </div>

//         {/* Price Section */}
//         <div className="flex items-center justify-between mb-4">
//           <div className="flex items-center gap-2">
//             <span className="text-2xl font-bold text-gray-900">${sellingPrice}</span>
//             {isOnSale && <span className="text-lg text-gray-400 line-through">${originalPrice}</span>}
//           </div>
//           {isOnSale && (
//             <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
//               Save ${(originalPrice - sellingPrice).toFixed(2)}
//             </span>
//           )}
//         </div>

//         {/* Add to Cart Button */}
//         <button
//           onClick={handleAddToCart}
//           className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group/btn"
//         >
//           <svg
//             className="w-5 h-5 group-hover/btn:animate-bounce"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             strokeWidth="2"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
//             />
//           </svg>
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   )
// }

// export default ProductCard




import { useNavigate } from "react-router-dom"

const ProductCard = ({ ProductCardDetails }) => {
  const { title, images = [], variants = [], _id } = ProductCardDetails
  const navigate = useNavigate()

  const sellingPrice = variants[0]?.price || 0
  const originalPrice = variants[0]?.originalPrice || sellingPrice
  const isOnSale = originalPrice > sellingPrice

  const handleRedirect = () => {
    navigate(`/productDetail/${_id}`)
  }

  // const handleAddToCart = (e) => {
  //   e.stopPropagation()
  // }

  return (
    <div className="group bg-[#fff6ea] rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300 cursor-pointer max-w-[500px]">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50" onClick={handleRedirect}>
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={images[0] || "/placeholder.svg?height=300&width=300"}
          alt={title}
          onError={(e) => {
            e.target.src = "/placeholder.svg?height=300&width=300"
          }}
        />

        {/* Second Image on Hover */}
        {images[1] && (
          <img
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            src={images[1] || "/placeholder.svg"}
            alt={`${title} - alternate`}
            onError={(e) => {
              e.target.style.display = "none"
            }}
          />
        )}

        {/* Simple Sale Badge */}
        {isOnSale && <div className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">SALE</div>}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3
          className="text-gray-900 font-medium text-sm mb-2 line-clamp-2 hover:text-gray-600 transition-colors"
          style={{ minHeight: "2.5rem", maxHeight: "2.5rem", display: "block" }}
          onClick={handleRedirect}
        >
          {title}
        </h3>
        <div className="flex items-center gap-2 mb-3"
          onClick={handleRedirect}>
          <span className="text-lg font-semibold text-gray-900">${sellingPrice}</span>
          {isOnSale && <span className="text-sm text-gray-400 line-through">${originalPrice}</span>}
        </div>

        {/* Add to Cart Button */}
        {/* <button
          onClick={handleAddToCart}
          className="w-full bg-[#091b43] text-white py-2.5 px-4 rounded text-sm font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          Add to Cart
        </button> */}
      </div>
    </div>
  )
}

export default ProductCard
