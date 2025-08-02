// import React from 'react';
// import { ShoppingCart, Search } from 'lucide-react';
// import { useState,useEffect } from 'react';
// import { useNavigate,Link } from 'react-router-dom'; // Import useNavigate from react-router-dom
// import API from '../api/AxiosInstance.js';



// const Navbar = () => {
// const [showSearchInput, setShowSearchInput] = useState(false);
// const [searchQuery, setSearchQuery] = useState('');
// const [searchResults, setSearchResults] = useState([]); // State to store search results

// const DropDown = () => {
//     const navigate = useNavigate(); // Import and use navigate from react-router-dom

//     return (
//         <div className="absolute top-10 right-0 bg-white shadow-lg rounded-md w-64 z-10">
//             <div className="p-4">
//                 <h2 className="text-lg font-semibold">Search Results</h2>
//                 <ul className="mt-2">
//                     {searchResults.map((result, index) => (
//                         <li
//                             key={index}
//                             className="py-2 px-4 hover:bg-gray-100 cursor-pointer"
//                             onClick={() => navigate(`/products/search?q=${result.title}`)} // Use navigate for navigation
//                         >
//                             <span className="text-gray-800">{result.title}</span>
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//     );
// };

// const [showDropDown, setShowDropDown] = useState(false);

// useEffect(() => {
//     handleSearchInputChange();
// }, [searchQuery]); // Call handleSearchClick whenever searchQuery changes

// const handleSearchInputChange = async () => {

//     if(searchQuery!= ''){
//     const response = await API.get(`/products?q=${searchQuery}&page=1&limit=5&sort=desc`)
    

//     setSearchResults(response.data); // Update search results state
//     // Display search results (you can implement a modal or dropdown to show results)
//     // This is just a placeholder, implement your own dropdown/modal for displaying result
//     }
//     // Reset search input and hide it
//     // setShowSearchInput(false);
// };

// const handleSearchClick = async (e) => {
//     setShowDropDown(!showDropDown);
//     if(showSearchInput){
//         // fetch data from API using searchQuery
//         handleSearchInputChange();
//         window.location.href = `/products/search?q=${searchQuery}`; // Redirect to the product listing page with the search query
//         setSearchQuery('');
//         setShowSearchInput(false);
       
//     }
//     if(!showSearchInput){
//         setShowSearchInput(true);
//     }
// };

// return (
//     <header className="w-full border-b shadow-sm">
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
//             {/* Logo */}
//             <div className="flex items-center space-x-2">
//                 <div className="text-[#091b43] text-2xl font-bold">TND</div>
//                 <span className="text-xl font-semibold name">TapNDraw</span>
//             </div>

//             {/* Navigation Links */}
//             <nav className="hidden md:flex space-x-6">
//                 <a href="/" className="font-semibold text-gray-800 hover:text-blue-600">Home</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">OverSized</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">Regular</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">Polo</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">Hoodie</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">Varsity</a>
//                 <a href="#" className="font-semibold text-gray-800 hover:text-blue-600">Premium</a>
//             </nav>

//             {/* Icons */}
//             <div className="flex items-center space-x-4">
//                 {showSearchInput && (
//                     <input
//                         type="text"
//                         placeholder="Search products..."
//                         className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600 max-md:position max-md:absolute max-md:top-[10vh] max-md:right-[10vw] max-md:w-[80vw]"
//                         onChange={(e)=>{
//                             // search logic here
//                             setSearchQuery(e.target.value);
                            
//                         }}
//                     />
//                 )}
//                 {showDropDown && <DropDown/>}
//                 <Search
//                     className="w-5 h-5 text-gray-700 cursor-pointer"
//                     onClick={handleSearchClick}
//                 />
//                 {/* {showDropDown && <DropDown/>} */}
//                 <Link to="/cart" className="relative">
//                 <div className="relative">
//                     <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
//                     <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">2</span>
//                 </div>
//                 </Link>
//             </div>
//         </div>
//     </header>
// );
// };

// export default Navbar;



// import { ShoppingCart, Search, Menu, X, ArrowRight, User, ChevronDown, ArrowLeft } from "lucide-react"
// import { useState, useEffect } from "react"
// import { useNavigate, Link } from "react-router-dom"
// import API from "../api/AxiosInstance.js"

// const Navbar = () => {
//   const [showSearchInput, setShowSearchInput] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [searchResults, setSearchResults] = useState([])
//   const [showDropDown, setShowDropDown] = useState(false)
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//   const [activeDropdown, setActiveDropdown] = useState(null)
//   const [mobileSubmenu, setMobileSubmenu] = useState(null)

//   // Dropdown data
//   const dropdownData = {
//     "shop-by-product": [
//       "HOODIES",
//       "CO-ORDS",
//       "T-SHIRTS",
//       "BABY TEES",
//       "CUTE TOPS",
//       "TANKS",
//       "TOPS",
//       "SHADES",
//       "BOTTOMS",
//       "DRESSES",
//       "ACCESSORIES",
//       "SWEATSHIRTS",
//       "CAMISOLE",
//     ],
//     "new-launches": [
//       "THE FOUR TWENTY CLUB",
//       "MOCHA COLLECTION",
//       "GRAPHITE",
//       "BUREGERBAE X VEEBA",
//       "BURGERBAE X SHADYGATORS",
//       "BURGER RACING CLUB",
//       "IT GIRL BABY TEES",
//     ],
//     "shop-by-gender": ["MEN", "WOMEN", "UNISEX", "KIDS"],
//     collections: [
//       "MUSIC",
//       "BURGER RACING CLUB",
//       "BURGER BOYS™",
//       "VAN GOGH",
//       "THE VISION",
//       "CONSTANCY",
//       "TRIXIE",
//       "MANIFESTATION",
//       "EXISTENCE",
//     ],
//     support: [
//       "CALL US",
//       "CHAT WITH US",
//       "EXCHANGE/REPLACEMENT",
//       "CANCEL ORDER",
//       "BULK ORDER",
//       "BECOME A VENDOR WITH US",
//       "BECOME AN INFLUENCER WITH US",
//       "BECOME A FRANCHISEE WITH US",
//     ],
//   }

//   const DropDown = () => {
//     const navigate = useNavigate()

//     return (
//       <div className="absolute top-10 right-0 bg-[#fff6ea] shadow-lg rounded-md w-64 z-10">
//         <div className="p-4">
//           <h2 className="text-lg font-semibold">Search Results</h2>
//           <ul className="mt-2">
//             {searchResults.map((result, index) => (
//               <li
//                 key={index}
//                 className="py-2 px-4 hover:bg-gray-100 cursor-pointer"
//                 onClick={() => navigate(`/products/search?q=${result.title}`)}
//               >
//                 <span className="text-gray-800">{result.title}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     )
//   }

//   // Desktop Dropdown Component
//   const DesktopDropdown = ({ items, isOpen }) => {
//     if (!isOpen) return null

//     return (
//       <div className="absolute top-full left-1/2 transform -translate-x-1/2 bg-[#fff6ea] shadow-lg rounded-md w-64 z-50 border mt-1">
//         <div className="py-2">
//           {items.map((item, index) => (
//             <a
//               key={index}
//               href="#"
//               className="block px-4 py-3 text-sm font-medium text-gray-800 hover:bg-[#091b43] hover:text-[white] transition-colors"
//             >
//               {item}
//             </a>
//           ))}
//         </div>
//       </div>
//     )
//   }

//   // Mobile Submenu Component
//   const MobileSubmenu = ({ title, items, onBack }) => {
//     return (
//       <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
//         {/* Submenu Header */}
//         <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
//           <button onClick={onBack} className="flex items-center space-x-2 p-2">
//             <ArrowLeft className="w-5 h-5 text-gray-700" />
//             <span className="text-gray-700 font-medium">{title}</span>
//           </button>

//           <div className="flex items-center space-x-2">
//             <div className="text-[#091b43] text-2xl font-bold">TND</div>
//             <span className="text-xl font-semibold">TapNDraw</span>
//           </div>

//           <div className="flex items-center space-x-4">
//             <Search className="w-5 h-5 text-gray-700" />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 2
//               </span>
//             </Link>
//           </div>
//         </div>

//         {/* Submenu Items */}
//         <div className="flex-1 overflow-y-auto px-4 py-6">
//           <nav className="space-y-4">
//             {items.map((item, index) => (
//               <a
//                 key={index}
//                 href="#"
//                 className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//                 onClick={() => {
//                   setMobileSubmenu(null)
//                   setIsMobileMenuOpen(false)
//                 }}
//               >
//                 {item}
//               </a>
//             ))}
//           </nav>
//         </div>
//       </div>
//     )
//   }

//   // Mobile Menu Component
//   const MobileMenu = () => {
//     return (
//       <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
//         {/* Mobile Menu Header */}
//         <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
//           <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
//             <X className="w-6 h-6 text-gray-700" />
//           </button>

//           <div className="flex items-center space-x-2">
//             <div className="text-[#091b43] text-2xl font-bold">TND</div>
//             <span className="text-xl font-semibold">TapNDraw</span>
//           </div>

//           <div className="flex items-center space-x-4">
//             <Search className="w-5 h-5 text-gray-700" onClick={handleSearchClick} />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 2
//               </span>
//             </Link>
//           </div>
//         </div>

//         {/* Mobile Menu Items */}
//         <div className="flex-1 overflow-y-auto px-4 py-6">
//           <nav className="space-y-6">
//             <a
//               href="/"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Home
//             </a>

//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Shop By Product", items: dropdownData["shop-by-product"] })}
//             >
//               Shop By Product
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>

//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Baby Tees
//             </a>

//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Best Selling
//             </a>

//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "New Launches", items: dropdownData["new-launches"] })}
//             >
//               New Launches
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>

//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Shop by Gender", items: dropdownData["shop-by-gender"] })}
//             >
//               Shop by Gender
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>

//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Collections", items: dropdownData["collections"] })}
//             >
//               Collections
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>

//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Track Order
//             </a>

//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Support", items: dropdownData["support"] })}
//             >
//               Support
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>

//             <a
//               href="#"
//               className="flex items-center py-4 text-lg font-medium text-gray-800"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               <User className="w-5 h-5 mr-3 text-gray-400" />
//               Login
//             </a>
//           </nav>
//         </div>
//       </div>
//     )
//   }

//   useEffect(() => {
//     handleSearchInputChange()
//   }, [searchQuery])

//   const handleSearchInputChange = async () => {

//     if (searchQuery != "") {
//       const response = await API.get(`/products?q=${searchQuery}&page=1&limit=5&sort=desc`)

//       setSearchResults(response.data)
//     }
//   }

//   const handleSearchClick = async (e) => {
//     setShowDropDown(!showDropDown)
//     if (showSearchInput) {
//       handleSearchInputChange()
//       window.location.href = `/products/search?q=${searchQuery}`
//       setSearchQuery("")
//       setShowSearchInput(false)
//     }
//     if (!showSearchInput) {
//       setShowSearchInput(true)
//     }
//   }

//   const handleMouseEnter = (dropdownName) => {
//     setActiveDropdown(dropdownName)
//   }

//   const handleMouseLeave = () => {
//     setActiveDropdown(null)
//   }

//   return (
//     <>
//       <header className="w-full border-b shadow-sm">
//         {/* Mobile Header */}
//         <div className="md:hidden flex items-center justify-between px-4 py-3">
//           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
//             <Menu className="w-6 h-6 text-gray-700" />
//           </button>

//           <div className="flex items-center space-x-2">
//             {/* <div className="text-[#091b43] text-2xl font-bold">TND</div> */}
//             {/* <span className="text-xl font-semibold">TapNDraw</span> */}
//             <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[16vw] min-w-[30px]" />
//           </div>

//           <div className="flex items-center space-x-4 relative">
//             {showSearchInput && (
//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 className="absolute top-10 right-0 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600 w-64 z-20"
//                 onChange={(e) => {
//                   setSearchQuery(e.target.value)
//                 }}
//               />
//             )}
//             {showDropDown && <DropDown />}
//             <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 2
//               </span>
//             </Link>
//           </div>
//         </div>

//         {/* Desktop Header */}
//         <div className="hidden md:block">
//           {/* Top Row - Logo, Login and Icons */}
//           <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
//             <div className="flex items-center space-x-2">
//               {/* <div className="text-[#091b43] text-2xl font-bold">TND</div>
//               <span className="text-xl font-semibold name">TapNDraw</span> */}
//               <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[10vw] min-w-[44px]" />
//             </div>

//             <div className="flex items-center space-x-6 relative">
//               {/* Login */}
//               <Link
//                 to="/login"
//                 className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
//               >
//                 <User className="w-4 h-4" />
//                 <span className="font-medium">Login</span>
//               </Link>

//               {showSearchInput && (
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value)
//                   }}
//                 />
//               )}
//               {showDropDown && <DropDown />}
//               <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
//               <Link to="/cart" className="relative">
//                 <div className="relative">
//                   <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
//                   <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                     2
//                   </span>
//                 </div>
//               </Link>
//             </div>
//           </div>

//           {/* Bottom Row - Navigation Categories */}
//           <div className="border-t border-gray-100 relative">
//             <div className="max-w-7xl mx-auto px-4 py-2">
//               <nav className="flex items-center justify-center space-x-8 overflow-visible flex-wrap">
//                 <a
//                   href="/"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   HOME
//                 </a>

//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("shop-by-product")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>SHOP BY PRODUCT</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown
//                     items={dropdownData["shop-by-product"]}
//                     isOpen={activeDropdown === "shop-by-product"}
//                   />
//                 </div>

//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   BABY TEES
//                 </a>

//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   BEST SELLING
//                 </a>

//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("new-launches")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>NEW LAUNCHES</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown items={dropdownData["new-launches"]} isOpen={activeDropdown === "new-launches"} />
//                 </div>

//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("shop-by-gender")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>SHOP BY GENDER</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown
//                     items={dropdownData["shop-by-gender"]}
//                     isOpen={activeDropdown === "shop-by-gender"}
//                   />
//                 </div>

//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("collections")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>COLLECTIONS</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown items={dropdownData["collections"]} isOpen={activeDropdown === "collections"} />
//                 </div>

//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   TRACK ORDER
//                 </a>

//                 {/* <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("support")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>SUPPORT</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown items={dropdownData["support"]} isOpen={activeDropdown === "support"} />
//                 </div> */}
//               </nav>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && !mobileSubmenu && <MobileMenu />}

//       {/* Mobile Submenu Overlay */}
//       {mobileSubmenu && (
//         <MobileSubmenu title={mobileSubmenu.title} items={mobileSubmenu.items} onBack={() => setMobileSubmenu(null)} />
//       )}
//     </>
//   )
// }

// export default Navbar



// import { ShoppingCart, Search, Menu, X, ArrowRight, User, ChevronDown, ArrowLeft, LogOut } from "lucide-react"
// import { useState, useEffect, use } from "react"
// import { useNavigate, Link } from "react-router-dom"
// import { useSelector } from "react-redux"
// import API from "../api/AxiosInstance.js"

// const Navbar = () => {
//   const [showSearchInput, setShowSearchInput] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [searchResults, setSearchResults] = useState([])
//   const [showDropDown, setShowDropDown] = useState(false)
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//   const [activeDropdown, setActiveDropdown] = useState(null)
//   const [mobileSubmenu, setMobileSubmenu] = useState(null)
//   const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("token"))
//   const cartLength = useSelector((state) => state.cart?.products?.length || 0)
//   const navigate = useNavigate()

//   // Dropdown data
//   const dropdownData = {
//     "shop-by-product": [
//       "HOODIES",
//       "CO-ORDS",
//       "T-SHIRTS",
//       "BABY TEES",
//       "CUTE TOPS",
//       "TANKS",
//       "TOPS",
//       "SHADES",
//       "BOTTOMS",
//       "DRESSES",
//       "ACCESSORIES",
//       "SWEATSHIRTS",
//       "CAMISOLE",
//     ],
//     "new-launches": [
//       "THE FOUR TWENTY CLUB",
//       "MOCHA COLLECTION",
//       "GRAPHITE",
//       "BUREGERBAE X VEEBA",
//       "BURGERBAE X SHADYGATORS",
//       "BURGER RACING CLUB",
//       "IT GIRL BABY TEES",
//     ],
//     "shop-by-gender": ["MEN", "WOMEN", "UNISEX", "KIDS"],
//     collections: [
//       "MUSIC",
//       "BURGER RACING CLUB",
//       "BURGER BOYS™",
//       "VAN GOGH",
//       "THE VISION",
//       "CONSTANCY",
//       "TRIXIE",
//       "MANIFESTATION",
//       "EXISTENCE",
//     ],
//     support: [
//       "CALL US",
//       "CHAT WITH US",
//       "EXCHANGE/REPLACEMENT",
//       "CANCEL ORDER",
//       "BULK ORDER",
//       "BECOME A VENDOR WITH US",
//       "BECOME AN INFLUENCER WITH US",
//       "BECOME A FRANCHISEE WITH US",
//     ],
//   }

//   const DropDown = () => {
//     const navigate = useNavigate()
//     return (
//       <div className="absolute top-10 right-0 bg-[#fff6ea] shadow-lg rounded-md w-64 z-10">
//         <div className="p-4">
//           <h2 className="text-lg font-semibold">Search Results</h2>
//           <ul className="mt-2">
//             {searchResults.map((result, index) => (
//               <li
//                 key={index}
//                 className="py-2 px-4 hover:bg-gray-100 cursor-pointer"
//                 onClick={() => navigate(`/products/search?q=${result.title}`)}
//               >
//                 <span className="text-gray-800">{result.title}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     )
//   }

//   // Desktop Dropdown Component
//   const DesktopDropdown = ({ items, isOpen }) => {
//     if (!isOpen) return null
//     return (
//       <div className="absolute top-full left-1/2 transform -translate-x-1/2 bg-[#fff6ea] shadow-lg rounded-md w-64 z-50 border mt-1">
//         <div className="py-2">
//           {items.map((item, index) => (
//             <a
//               key={index}
//               href="#"
//               className="block px-4 py-3 text-sm font-medium text-gray-800 hover:bg-[#091b43] hover:text-[white] transition-colors"
//             >
//               {item}
//             </a>
//           ))}
//         </div>
//       </div>
//     )
//   }

//   // Mobile Submenu Component
//   const MobileSubmenu = ({ title, items, onBack }) => {
//     return (
//       <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
//         {/* Submenu Header */}
//         <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
//           <button onClick={onBack} className="flex items-center space-x-2 p-2">
//             <ArrowLeft className="w-5 h-5 text-gray-700" />
//             <span className="text-gray-700 font-medium">{title}</span>
//           </button>
//           <div className="flex items-center space-x-2">
//             <div className="text-[#091b43] text-2xl font-bold">TND</div>
//             <span className="text-xl font-semibold">TapNDraw</span>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Search className="w-5 h-5 text-gray-700" />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartLength}
//               </span>
//             </Link>
//           </div>
//         </div>
//         {/* Submenu Items */}
//         <div className="flex-1 overflow-y-auto px-4 py-6">
//           <nav className="space-y-4">
//             {items.map((item, index) => (
//               <a
//                 key={index}
//                 href="#"
//                 className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//                 onClick={() => {
//                   setMobileSubmenu(null)
//                   setIsMobileMenuOpen(false)
//                 }}
//               >
//                 {item}
//               </a>
//             ))}
//           </nav>
//         </div>
//       </div>
//     )
//   }

//   // Mobile Menu Component
//   const MobileMenu = () => {
//     return (
//       <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
//         {/* Mobile Menu Header */}
//         <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
//           <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
//             <X className="w-6 h-6 text-gray-700" />
//           </button>
//           <div className="flex items-center space-x-2">
//             <div className="text-[#091b43] text-2xl font-bold">TND</div>
//             <span className="text-xl font-semibold">TapNDraw</span>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Search className="w-5 h-5 text-gray-700" onClick={handleSearchClick} />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartLength}
//               </span>
//             </Link>
//           </div>
//         </div>
//         {/* Mobile Menu Items */}
//         <div className="flex-1 overflow-y-auto px-4 py-6">
//           <nav className="space-y-6">
//             <a
//               href="/"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Home
//             </a>
//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Shop By Product", items: dropdownData["shop-by-product"] })}
//             >
//               Shop By Product
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>
//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Baby Tees
//             </a>
//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Best Selling
//             </a>
//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "New Launches", items: dropdownData["new-launches"] })}
//             >
//               New Launches
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>
//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Shop by Gender", items: dropdownData["shop-by-gender"] })}
//             >
//               Shop by Gender
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>
//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Collections", items: dropdownData["collections"] })}
//             >
//               Collections
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>
//             <a
//               href="#"
//               className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
//               onClick={() => setIsMobileMenuOpen(false)}
//             >
//               Track Order
//             </a>
//             <button
//               className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
//               onClick={() => setMobileSubmenu({ title: "Support", items: dropdownData["support"] })}
//             >
//               Support
//               <ArrowRight className="w-5 h-5 text-gray-400" />
//             </button>
//             {isLoggedIn ? (
//               <button
//                 className="flex items-center py-4 text-lg font-medium text-gray-800"
//                 onClick={() => {
//                   localStorage.removeItem("token")
//                   setIsLoggedIn(false)
//                   setIsMobileMenuOpen(false)
//                   navigate("/login")
//                 }}
//               >
//                 <LogOut className="w-5 h-5 mr-3 text-gray-400" />
//                 Logout
//               </button>
//             ) : (
//               <a
//                 href="/login"
//                 className="flex items-center py-4 text-lg font-medium text-gray-800"
//                 onClick={() => setIsMobileMenuOpen(false)}
//               >
//                 <User className="w-5 h-5 mr-3 text-gray-400" />
//                 Login
//               </a>
//             )}
//           </nav>
//         </div>
//       </div>
//     )
//   }

//   useEffect(() => {
//     handleSearchInputChange()
//     setIsLoggedIn(!!localStorage.getItem("token"))
//     // Listen for route changes to update login state
//     const unlisten = navigate((location) => {
//       setIsLoggedIn(!!localStorage.getItem("token"))
//     })
//     return () => {
//       if (typeof unlisten === "function") unlisten()
//     }
//   }, [searchQuery, navigate])

//   const handleSearchInputChange = async () => {
//     if (searchQuery !== "") {
//       const response = await API.get(`/products?q=${searchQuery}&page=1&limit=5&sort=desc`)
//       setSearchResults(response.data)
//     }
//   }

//   const handleSearchClick = async (e) => {
//     setShowDropDown(!showDropDown)
//     if (showSearchInput) {
//       handleSearchInputChange()
//       window.location.href = `/products/search?q=${searchQuery}`
//       setSearchQuery("")
//       setShowSearchInput(false)
//     }
//     if (!showSearchInput) {
//       setShowSearchInput(true)
//     }
//   }

//   const handleMouseEnter = (dropdownName) => {
//     setActiveDropdown(dropdownName)
//   }

//   const handleMouseLeave = () => {
//     setActiveDropdown(null)
//   }

//   const handleLogout = () => {
//     localStorage.removeItem("token")
//     setIsLoggedIn(false)
//     navigate("/login")
//   }

//   return (
//     <>
//       <header className="w-full border-b shadow-sm">
//         {/* Mobile Header */}
//         <div className="md:hidden flex items-center justify-between px-4 py-3">
//           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
//             <Menu className="w-6 h-6 text-gray-700" />
//           </button>
//           <div className="flex items-center space-x-2">
//             <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[16vw] min-w-[30px]" />
//           </div>
//           <div className="flex items-center space-x-4 relative">
//             {showSearchInput && (
//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 className="absolute top-10 right-0 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600 w-64 z-20"
//                 onChange={(e) => {
//                   setSearchQuery(e.target.value)
//                 }}
//               />
//             )}
//             {showDropDown && <DropDown />}
//             <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
//             <Link to="/cart" className="relative">
//               <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
//               <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                 {cartLength}
//               </span>
//             </Link>
//           </div>
//         </div>

//         {/* Desktop Header */}
//         <div className="hidden md:block">
//           {/* Top Row - Logo, Login/Logout and Icons */}
//           <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
//             <div className="flex items-center space-x-2">
//               <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[10vw] min-w-[44px]" />
//             </div>
//             <div className="flex items-center space-x-6 relative">
//               {isLoggedIn ? (
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   <span className="font-medium">Logout</span>
//                 </button>
//               ) : (
//                 <Link
//                   to="/login"
//                   className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
//                 >
//                   <User className="w-4 h-4" />
//                   <span className="font-medium">Login</span>
//                 </Link>
//               )}
//               {showSearchInput && (
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   onChange={(e) => {
//                     setSearchQuery(e.target.value)
//                   }}
//                 />
//               )}
//               {showDropDown && <DropDown />}
//               <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
//               <Link to="/cart" className="relative">
//                 <div className="relative">
//                   <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
//                   <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
//                     {cartLength}
//                   </span>
//                 </div>
//               </Link>
//             </div>
//           </div>

//           {/* Bottom Row - Navigation Categories */}
//           <div className="border-t border-gray-100 relative">
//             <div className="max-w-7xl mx-auto px-4 py-2">
//               <nav className="flex items-center justify-center space-x-8 overflow-visible flex-wrap">
//                 <a
//                   href="/"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   HOME
//                 </a>
//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("shop-by-product")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>SHOP BY PRODUCT</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown
//                     items={dropdownData["shop-by-product"]}
//                     isOpen={activeDropdown === "shop-by-product"}
//                   />
//                 </div>
//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   BABY TEES
//                 </a>
//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   BEST SELLING
//                 </a>
//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("new-launches")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>NEW LAUNCHES</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown items={dropdownData["new-launches"]} isOpen={activeDropdown === "new-launches"} />
//                 </div>
//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("shop-by-gender")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>SHOP BY GENDER</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown
//                     items={dropdownData["shop-by-gender"]}
//                     isOpen={activeDropdown === "shop-by-gender"}
//                   />
//                 </div>
//                 <div
//                   className="relative"
//                   onMouseEnter={() => handleMouseEnter("collections")}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
//                     <span>COLLECTIONS</span>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                   <DesktopDropdown items={dropdownData["collections"]} isOpen={activeDropdown === "collections"} />
//                 </div>
//                 <a
//                   href="#"
//                   className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
//                 >
//                   TRACK ORDER
//                 </a>
//               </nav>
//             </div>
//           </div>
//         </div>
//       </header>
//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && !mobileSubmenu && <MobileMenu />}
//       {/* Mobile Submenu Overlay */}
//       {mobileSubmenu && (
//         <MobileSubmenu title={mobileSubmenu.title} items={mobileSubmenu.items} onBack={() => setMobileSubmenu(null)} />
//       )}
//     </>
//   )
// }

// export default Navbar



import { ShoppingCart, Search, Menu, X, ArrowRight, User, ChevronDown, ArrowLeft, LogOut } from "lucide-react"
import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useSelector } from "react-redux"
import API from "../api/AxiosInstance.js"

const Navbar = () => {
  const [showSearchInput, setShowSearchInput] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [showDropDown, setShowDropDown] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [mobileSubmenu, setMobileSubmenu] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"))
  const [userName, setUserName] = useState("Profile")
  const cartLength = useSelector((state) => state.cart?.products?.length || 0)
  const navigate = useNavigate()

  // Dropdown data
  const dropdownData = {
    "shop-by-product": [
      "HOODIES",
      "CO-ORDS",
      "T-SHIRTS",
      "BABY TEES",
      "CUTE TOPS",
      "TANKS",
      "TOPS",
      "SHADES",
      "BOTTOMS",
      "DRESSES",
      "ACCESSORIES",
      "SWEATSHIRTS",
      "CAMISOLE",
    ],
    "new-launches": [
      "THE FOUR TWENTY CLUB",
      "MOCHA COLLECTION",
      "GRAPHITE",
      "BUREGERBAE X VEEBA",
      "BURGERBAE X SHADYGATORS",
      "BURGER RACING CLUB",
      "IT GIRL BABY TEES",
    ],
    "shop-by-gender": ["MEN", "WOMEN", "UNISEX", "KIDS"],
    collections: [
      "MUSIC",
      "BURGER RACING CLUB",
      "BURGER BOYS™",
      "VAN GOGH",
      "THE VISION",
      "CONSTANCY",
      "TRIXIE",
      "MANIFESTATION",
      "EXISTENCE",
    ],
    support: [
      "CALL US",
      "CHAT WITH US",
      "EXCHANGE/REPLACEMENT",
      "CANCEL ORDER",
      "BULK ORDER",
      "BECOME A VENDOR WITH US",
      "BECOME AN INFLUENCER WITH US",
      "BECOME A FRANCHISEE WITH US",
    ],
  }

  // Fetch user name if logged in
  useEffect(() => {

   const fetchUserName = async () => {
      if (isLoggedIn) {
        try {
          const response = await API.get("/auth/me")
          setUserName(response.data.username || "Profile")
        } catch (error) {
          console.error("Failed to fetch user name")
          setUserName("Profile")
        }
      } else {
        setUserName("Profile")
      }
    }
    fetchUserName()


    setIsLoggedIn(!!localStorage.getItem("token"))

     const unlisten = navigate((location) => {
      setIsLoggedIn(!!localStorage.getItem("token"))
    })
    return () => {
      if (typeof unlisten === "function") unlisten()
    }
  }, [isLoggedIn, navigate])

  const DropDown = () => {
    const navigate = useNavigate()
    return (
      <div className="absolute top-10 right-0 bg-[#fff6ea] shadow-lg rounded-md w-64 z-10">
        <div className="p-4">
          <h2 className="text-lg font-semibold">Search Results</h2>
          <ul className="mt-2">
            {searchResults.map((result, index) => (
              <li
                key={index}
                className="py-2 px-4 hover:bg-gray-100 cursor-pointer"
                onClick={() => navigate(`/products/search?q=${result.title}`)}
              >
                <span className="text-gray-800">{result.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  // Desktop Dropdown Component
  const DesktopDropdown = ({ items, isOpen }) => {
    if (!isOpen) return null
    return (
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 bg-[#fff6ea] shadow-lg rounded-md w-64 z-50 border mt-1">
        <div className="py-2">
          {items.map((item, index) => (
            <a
              key={index}
              href="#"
              className="block px-4 py-3 text-sm font-medium text-gray-800 hover:bg-[#091b43] hover:text-[white] transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    )
  }

  // Mobile Submenu Component
  const MobileSubmenu = ({ title, items, onBack }) => {
    return (
      <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
        {/* Submenu Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
          <button onClick={onBack} className="flex items-center space-x-2 p-2">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
            <span className="text-gray-700 font-medium">{title}</span>
          </button>
          <div className="flex items-center space-x-2">
            <div className="text-[#091b43] text-2xl font-bold">TND</div>
            <span className="text-xl font-semibold">TapNDraw</span>
          </div>
          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-gray-700" />
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
                {cartLength}
              </span>
            </Link>
          </div>
        </div>
        {/* Submenu Items */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <nav className="space-y-4">
            {items.map((item, index) => (
              <a
                key={index}
                href="#"
                className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
                onClick={() => {
                  setMobileSubmenu(null)
                  setIsMobileMenuOpen(false)
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    )
  }

  // Mobile Menu Component
  const MobileMenu = () => {
    return (
      <div className="fixed inset-0 bg-[#fff6ea] z-50 md:hidden flex flex-col">
        {/* Mobile Menu Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0">
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
            <X className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="text-[#091b43] text-2xl font-bold">TND</div>
            <span className="text-xl font-semibold">TapNDraw</span>
          </div>
          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-gray-700" onClick={handleSearchClick} />
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
                {cartLength}
              </span>
            </Link>
          </div>
        </div>
        {/* Mobile Menu Items */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <nav className="space-y-6">
            <a
              href="/"
              className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <button
              className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
              onClick={() => setMobileSubmenu({ title: "Shop By Product", items: dropdownData["shop-by-product"] })}
            >
              Shop By Product
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </button>
            <a
              href="#"
              className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Baby Tees
            </a>
            <a
              href="#"
              className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Best Selling
            </a>
            <button
              className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
              onClick={() => setMobileSubmenu({ title: "New Launches", items: dropdownData["new-launches"] })}
            >
              New Launches
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </button>
            <button
              className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
              onClick={() => setMobileSubmenu({ title: "Shop by Gender", items: dropdownData["shop-by-gender"] })}
            >
              Shop by Gender
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </button>
            <button
              className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
              onClick={() => setMobileSubmenu({ title: "Collections", items: dropdownData["collections"] })}
            >
              Collections
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </button>
            <a
              href="#"
              className="block py-4 text-lg font-medium text-gray-800 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Track Order
            </a>
            <button
              className="flex items-center justify-between w-full py-4 text-lg font-medium text-gray-800 border-b border-gray-100 text-left"
              onClick={() => setMobileSubmenu({ title: "Support", items: dropdownData["support"] })}
            >
              Support
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </button>
            {isLoggedIn ? (
              <>
                <button
                  className="flex items-center py-4 text-lg font-medium text-gray-800"
                  onClick={() => {
                    navigate("/orders")
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <User className="w-5 h-5 mr-3 text-gray-400" />
                  {userName}
                </button>
                <button
                  className="flex items-center py-4 text-lg font-medium text-gray-800"
                  onClick={() => {
                    localStorage.removeItem("token")
                    setIsLoggedIn(false)
                    setIsMobileMenuOpen(false)
                    navigate("/login")
                  }}
                >
                  <LogOut className="w-5 h-5 mr-3 text-gray-400" />
                  Logout
                </button>
              </>
            ) : (
              <a
                href="/login"
                className="flex items-center py-4 text-lg font-medium text-gray-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="w-5 h-5 mr-3 text-gray-400" />
                Login
              </a>
            )}
          </nav>
        </div>
      </div>
    )
  }

  useEffect(() => {
    if (searchQuery !== "") {
      handleSearchInputChange()
    }
  }, [searchQuery])

  const handleSearchInputChange = async () => {
    if (searchQuery !== "") {
      const response = await API.get(`/products?q=${searchQuery}&page=1&limit=5&sort=desc`)
      setSearchResults(response.data)
    }
  }

  const handleSearchClick = async (e) => {
    setShowDropDown(!showDropDown)
    if (showSearchInput) {
      handleSearchInputChange()
      navigate(`/products/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery("")
      setShowSearchInput(false)
    }
    if (!showSearchInput) {
      setShowSearchInput(true)
    }
  }

  const handleMouseEnter = (dropdownName) => {
    setActiveDropdown(dropdownName)
  }

  const handleMouseLeave = () => {
    setActiveDropdown(null)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    navigate("/login")
  }

  const handleProfileClick = () => {
    navigate("/orders")
  }

  return (
    <>
      <header className="w-full border-b shadow-sm">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center space-x-2">
            <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[16vw] min-w-[30px]" />
          </div>
          <div className="flex items-center space-x-4 relative">
            {/* Profile icon for mobile */}
            {isLoggedIn && (
              <button
                onClick={handleProfileClick}
                className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
                title="Show your orders"
              >
                <User className="w-5 h-5" />
              </button>
            )}
            {showSearchInput && (
              <input
                type="text"
                placeholder="Search products..."
                className="absolute top-10 right-0 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600 w-64 z-20"
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                }}
              />
            )}
            {showDropDown && <DropDown />}
            <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
              <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
                {cartLength}
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block">
          {/* Top Row - Logo, Profile, Login/Logout and Icons */}
          <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
            <div className="flex items-center space-x-2">
              <img src="/assets/logo.svg" alt="TapNDraw Logo" className="w-[10vw] min-w-[44px]" />
            </div>
            <div className="flex items-center space-x-6 relative">
              {isLoggedIn ? (
                <>
                  {/* Profile icon and name */}
                  <button
                    onClick={handleProfileClick}
                    className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
                    title="Show your orders"
                  >
                    <User className="w-4 h-4" />
                    <span className="font-medium">{userName}</span>
                  </button>
                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-1 text-gray-700 hover:text-[#091b43] transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="font-medium">Login</span>
                </Link>
              )}
              {showSearchInput && (
                <input
                  type="text"
                  placeholder="Search products..."
                  className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                  }}
                />
              )}
              {showDropDown && <DropDown />}
              <Search className="w-5 h-5 text-gray-700 cursor-pointer" onClick={handleSearchClick} />
              <Link to="/cart" className="relative">
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
                  <span className="absolute -top-2 -right-2 text-xs bg-[#091b43] text-white rounded-full w-5 h-5 flex items-center justify-center">
                    {cartLength}
                  </span>
                </div>
              </Link>
            </div>
          </div>
          {/* Bottom Row - Navigation Categories */}
          <div className="border-t border-gray-100 relative">
            <div className="max-w-7xl mx-auto px-4 py-2">
              <nav className="flex items-center justify-center space-x-8 overflow-visible flex-wrap">
                <a
                  href="/"
                  className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
                >
                  HOME
                </a>
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("shop-by-product")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
                    <span>SHOP BY PRODUCT</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <DesktopDropdown
                    items={dropdownData["shop-by-product"]}
                    isOpen={activeDropdown === "shop-by-product"}
                  />
                </div>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
                >
                  BABY TEES
                </a>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
                >
                  BEST SELLING
                </a>
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("new-launches")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
                    <span>NEW LAUNCHES</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <DesktopDropdown items={dropdownData["new-launches"]} isOpen={activeDropdown === "new-launches"} />
                </div>
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("shop-by-gender")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
                    <span>SHOP BY GENDER</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <DesktopDropdown
                    items={dropdownData["shop-by-gender"]}
                    isOpen={activeDropdown === "shop-by-gender"}
                  />
                </div>
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("collections")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="flex items-center space-x-1 font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors">
                    <span>COLLECTIONS</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <DesktopDropdown items={dropdownData["collections"]} isOpen={activeDropdown === "collections"} />
                </div>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-[#091b43] whitespace-nowrap py-2 transition-colors"
                >
                  TRACK ORDER
                </a>
              </nav>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && !mobileSubmenu && <MobileMenu />}
      {/* Mobile Submenu Overlay */}
      {mobileSubmenu && (
        <MobileSubmenu title={mobileSubmenu.title} items={mobileSubmenu.items} onBack={() => setMobileSubmenu(null)} />
      )}
    </>
  )
}

export default Navbar
