import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateAccount = ({ openLogin }) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        mobile: "",
        otp: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-sm sm:max-w-md md:max-w-lg p-6 sm:p-8 rounded-2xl shadow-lg"
            >
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-5 sm:mb-6">
                    Create Account
                </h2>

                {/* Name */}
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Email */}
                <input
                    type="email"
                    name="email"
                    placeholder="Email"   // ya "" agar bilkul blank chahiye
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="off"   // ✅ important
                    className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Password */}
                <input
                    type="password"
                    name="password"
                    placeholder="Password" // ya "" agar blank chahiye
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"  // ✅ autofill stop karega
                    className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* Mobile */}
                <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                {/* OTP */}
                <div className="flex flex-col sm:flex-row gap-2 mb-4">
                    <input
                        type="text"
                        name="otp"
                        placeholder="Enter OTP"
                        value={formData.otp}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        type="button"
                        className="w-full sm:w-auto bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition"
                    >
                        Send OTP
                    </button>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition"
                >
                    Create Account
                </button>

                {/* Login Link */}
                <p className="text-center mt-4 text-sm">
                    Already have an account?{" "}
                    <span
                        className="text-blue-500 cursor-pointer font-semibold hover:underline"
                        onClick={() => {
                            openLogin();
                            navigate("/");
                        }}
                    >
                        Login
                    </span>
                </p>
            </form>
        </div>
    );
};

export default CreateAccount;