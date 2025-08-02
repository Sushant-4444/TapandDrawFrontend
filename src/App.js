import { BrowserRouter as Router, Routes, Route, Navigate, useSearchParams, useParams } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Footer from "./components/Footer.jsx";
import Cart from "./components/Cart.jsx";
import NotFound from "./pages/notfound.jsx";
import { ToastContainer } from "react-toastify";
import Main from "./pages/Main.jsx";
import ProductListing from "./components/ProductListing.jsx";
import ProductDetails from "./components/ProductDetail.jsx";
import {Provider} from 'react-redux';
import store from "./redux/store.js";
import PlaceOrderPage from "./components/Order_Place.jsx";
import Marquee from "./components/Marquee.jsx";
import PaymentStatus from "./components/PaymentStatus.jsx";
import Orders from "./components/Orders.jsx";
import { useEffect } from "react";
import API from "./api/AxiosInstance.js";
import { useDispatch } from "react-redux";
import { login } from "./redux/slices/userSlice.js";
import { setCartFromBackend } from "./redux/slices/cartSlice.js";

function CategoryProductListing() {
  const { category } = useParams(); // Extract the category from the route
  return <ProductListing category={decodeURIComponent(category)} searchquery={undefined} />;
}

function SearchProductListing() {
  const [searchParams] = useSearchParams(); // Extract query parameters
  const searchQuery = searchParams.get("q"); // Get the 'q' parameter
  return <ProductListing searchquery={decodeURIComponent(searchQuery)} category={undefined} />;
}

function FindProductDetails() {
  const { productID } = useParams(); // Extract the product ID from the route
  return <ProductDetails productID={productID} />;
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      API.get("/auth/me")
        .then(res => {
          dispatch(login({ userId: res.data._id }));
          return API.get(`/carts/find/${res.data._id}`);
        })
        .then(cartRes => {
          const backendCart = Array.isArray(cartRes.data?.products) ? cartRes.data.products : [];
          dispatch(setCartFromBackend(backendCart));
        })
        .catch((e) => {
          console.error("Failed to fetch user or cart data");

          // Optionally handle error or clear token
        });
    }
  }, [dispatch]);

  return (
    <>
    <Provider store={store}>
      <Router>
        <Marquee />
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Main />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<ProductListing category={undefined} />} />
          <Route path="/products/:category" element={<CategoryProductListing />} />
          <Route path="/products/search" element={<SearchProductListing />} />
          <Route path="/productDetail/:productID" element={<FindProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/placeorder" element={<PlaceOrderPage />} />
          <Route path="/payment_status" element={<PaymentStatus />} />
          <Route path="/orders" element={<Orders />} />

          {/* Not Found Route */}
          <Route path="/notfound" element={<NotFound />} />  
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Footer />
        <ToastContainer />
      </Router>
    </Provider>
    </>
  );
}

export default App;