import { useState } from "react";
import API from "../api/AxiosInstance.js"; // Adjust the import path as necessary
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import CSS for toast notifications
import {useNavigate} from 'react-router-dom'; // Import useNavigate for redirection
import {useDispatch} from 'react-redux'; // Import useDispatch for Redux actions
import { login } from "../redux/slices/userSlice.js"; // Import the login action from your user slice
import { setCartFromBackend } from "../redux/slices/cartSlice.js"; // Import the action to set cart from backend

const LoginForm = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // Initialize useNavigate for redirection
  const dispatch = useDispatch(); // Initialize useDispatch for Redux actions
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.accessToken);
      dispatch(login({ userId: res.data._id})); // Dispatch the login action with userId and token
      try {
      const cartRes = await API.get(`/carts/find/${res.data._id}`);
      const backendCart = Array.isArray(cartRes.data?.products) ? cartRes.data.products : [];
      dispatch(setCartFromBackend(backendCart));
    } catch (cartErr) {
      dispatch(setCartFromBackend([])); // fallback to empty cart
    }
      toast.success("Login successful!");
      
      // Redirect to the homepage or dashboard after successful login
      navigate("/"); // Adjust the path as necessary
      
    } catch (err) {
      // alert("Login failed");
      toast.error("Login failed: " + (err.response?.data|| "An unexpected error occurred"));
      console.error("Login error"); // Debugging error
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-4">
      <h2 className="text-[3vw] font-bold text-center text-gray-800">Login</h2>
      <input className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw] w-[max(250px,30vw)]" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw] w-[max(250px,30vw)]" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <button className="bg-[#091b4e] text-white p-3 rounded-lg hover:bg-[#091b4e] transition duration-200 mb-[1.5vw] w-[max(250px,30vw)]" type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
