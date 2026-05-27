import api from "../api";

export const sendOtp = async (email) => {
  const res = await api.post("/send-otp", { email });
  return res.data;
};

export const verifyOtp = async (email, otp) => {
  const res = await api.post("/verify-otp", { email, otp });
  return res.data;
};

export const signup = async (data) => {
  const res = await api.post("/create", data);
  return res.data;
};