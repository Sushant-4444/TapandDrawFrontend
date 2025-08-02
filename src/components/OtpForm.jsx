import { useState } from "react";
import API from "../api/AxiosInstance.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OtpForm = ({ email }) => {
  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/verify-otp", { email, otp });
      // alert("User verified! 🎉");
      toast.success("User verified! 🎉");
      window.location.href = "/login"; // Redirect to login page after successful verification
      // You can redirect to login or homepage
    } catch (err) {
      alert("Invalid OTP");
    }
  };

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-6 rounded-lg w-full max-w-sm"
    >
      <h2 className="text-[3vw] font-bold text-center text-gray-800">Verify OTP</h2>
      <p className="text-sm text-gray-500 text-center">
        Enter the OTP sent to <span className="font-medium text-gray-700">{email}</span>
      </p>
      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        required
        className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-[1.5vw]"
      />
      <button
        type="submit"
        className="bg-[#ffc809] text-white p-3 rounded-lg hover:bg-[#ffc600] transition duration-200 "
      >
        Verify
      </button>
    </form>
    </>
  );
};

export default OtpForm;