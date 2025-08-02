import { useState } from "react";
import API from "../api/AxiosInstance.js";
import {toast,ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const RegisterForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/auth/register", form);
      toast.success("Registration successful! Please check your email for the OTP.")
      onSuccess(form.email); // Navigate to OTP or handle success
      // alert("Registration successful! Please check your email for the OTP.");

    } catch (err) {
      const errorMessage = err.response?.data?.message || "An unexpected error occurred";
      // alert("Registration failed: " + errorMessage);
      toast.error("Registration failed: " + errorMessage);
    }
  };

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 rounded-lg w-full max-w-md"
    >
      <h2 className="text-[3vw] font-bold text-center text-gray-800">Register</h2>
      <input
        placeholder="Username"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw]"
      />
      <input
        placeholder="Email"
        type="email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw]"
      />
      <input
        placeholder="Phone"
        type="tel"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        required
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw]"
      />
      <div className="flex flex-col gap-2 mb-[1.5vw]">
        <label className="text-gray-700 font-medium">Gender</label>
        <div className="flex gap-4 items-center bg-[#ffffff] p-3 rounded-lg border border-gray-300">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            />
            Male
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            />
            Female
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="other"
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            />
            Other
          </label>
        </div>
      </div>
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw]"
      />
      <button
        type="submit"
        className="bg-[#ffc809] text-white p-3 rounded-lg hover:bg-[#ffc600] transition duration-200 mb-[1.5vw]"
      >
        Register
      </button>
    </form>
    
    </>
  );
};

export default RegisterForm;