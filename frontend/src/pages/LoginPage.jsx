import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ closeLogin, setIsLoggedIn }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // handle change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleLogin = () => {
  if (!formData.email || !formData.password) {
    setError("Please fill all fields");
    return;
  }

  const userData = {
    email: formData.email,
    name: formData.email.split("@")[0],
  };

  localStorage.setItem("user", JSON.stringify(userData));

  // ✅ ADD THIS LINE
  localStorage.setItem("userName", userData.name);

  setIsLoggedIn(true);
  closeLogin();
};

  return (
    <div className="fixed inset-0 flex justify-end bg-black/40 z-50">

      {/* Right Panel */}
      <div className="w-full sm:w-96 h-full bg-white p-6 shadow-2xl relative">

        {/* Close */}
        <div className="flex justify-end">
          <IoClose
            onClick={closeLogin}
            className="text-4xl cursor-pointer hover:text-red-500"
          />
        </div>

        {/* Title */}
        <div className="mt-16">
          <h1 className="text-4xl font-semibold">Login</h1>

          <p className="mt-4 text-gray-600">
            or{" "}
            <span
              className="text-orange-500 font-semibold cursor-pointer hover:underline"
              onClick={() => {
                closeLogin();
                navigate("/createAccount");
              }}
            >
              Create an account
            </span>
          </p>
        </div>

        {/* Inputs */}
        <div className="mt-12 space-y-6">

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="off"
            className="w-full border rounded-xl px-4 py-4 focus:outline-none focus:border-orange-500"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              className="w-full border rounded-xl px-4 py-4 pr-12 focus:outline-none focus:border-orange-500"
            />

            {/* Show/Hide */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-sm text-gray-600"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition"
        >
          Login
        </button>

        <p className="text-sm mt-4">
          By clicking on Login, I accept the{" "}
          <span className="font-bold">
            Terms & Conditions & Privacy Policy
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;