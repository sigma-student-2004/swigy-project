import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp, signup, verifyOtp } from "../services/authServices.js";

const CreateAccount = ({ openLogin }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    otp: "",
  });

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Send OTP
  const handleSendOtp = async () => {
    if (!formData.mobile) {
      return setErr("Enter mobile first");
    }

    try {
      setOtpLoading(true);
      setErr("");
      const res = await sendOtp(formData.mobile);
      setMsg(res.message);
    } catch (error) {
      setErr(error.response?.data?.message || "OTP failed");
    } finally {
      setOtpLoading(false);
    }
  };

  // ✅ FINAL SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, mobile, otp } = formData;

    if (!name || !email || !password || !mobile || !otp) {
      return setErr("All fields required");
    }

    try {
      setLoading(true);
      setErr("");
      setMsg("");

      // 🔥 STEP 1: Verify OTP
      await verifyOtp(mobile, otp);

      // 🔥 STEP 2: Create Account
      const res = await signup({
        name,
        email,
        password,
        mobile,
      });

      setMsg(res.message || "Account created");

      setTimeout(() => navigate("/"), 1500);

    } catch (error) {
      setErr(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-md p-6 rounded-xl shadow-md">

        <h2 className="text-2xl font-bold text-center mb-5">Create Account</h2>

        {msg && <p className="text-green-500 text-center">{msg}</p>}
        {err && <p className="text-red-500 text-center">{err}</p>}

        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-3 mb-3 border rounded" />
        <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 mb-3 border rounded" />
        <input name="password" placeholder="Password" onChange={handleChange} className="w-full p-3 mb-3 border rounded" />
        <input name="mobile" placeholder="Mobile" onChange={handleChange} className="w-full p-3 mb-3 border rounded" />

        <div className="flex gap-2 mb-3">
          <input name="otp" placeholder="OTP" onChange={handleChange} className="w-full p-3 border rounded" />
          <button type="button" onClick={handleSendOtp} className="bg-blue-500 text-white px-3 rounded">
            {otpLoading ? "..." : "OTP"}
          </button>
        </div>

        <button type="submit" className="w-full bg-green-500 text-white p-3 rounded">
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;