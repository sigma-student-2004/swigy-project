import api from "../api";

export const sendOtp = async (mobile) => {
  const res = await api.post("/send-otp", { mobile });
  return res.data;
};

export const verifyOtp = async (mobile, otp) => {
  const res = await api.post("/verify-otp", { mobile, otp });
  return res.data;
};

export const signup = async (data) => {
  const res = await api.post("/create", data);
  return res.data;
};