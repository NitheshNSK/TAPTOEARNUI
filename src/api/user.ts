import api from "./api";
export async function fetchProfile() {
  const res = await api.get("/wallet/profile");
  return res.data.user;
}

export async function fetchLevelConfigs() {
  const res = await api.get("/rewards/levels");
  return res.data.levels;
}

export const fetchWithdrawLimits = async () => {
  const res = await api.get("/auth/withdraw-limits");
  return res.data;
};

export const postWithdrawRequest = async (amount: number) => {
  const res = await api.post("/wallet/withdraw", { amount });
  return res.data;
};

export const fetchWithdrawHistory = async () => {
  const res = await api.get('/wallet/history');
  console.log(res.data.history)
  return res.data.history; 
};

export const fetchReferalDetails = async () => {
  const res = await api.get('/rewards/referral');

  return res.data; 
};