import axios from 'axios';

const api=axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
})

export const getDeals=async()=>{
    const response=await api.get('/deals');
    return response.data
}
export const getDealById=async(id:string)=>{
    const response=await api.get(`/deals/${id}`);
    return response.data
}
export const claimDeal = async (dealId: string, token: string) => {
  const response = await api.post(
    `/claims/${dealId}`,
    {}, 
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return response.data;
};
export const getMyClaims = async (token: string) => {
  const response = await api.get("/claims/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
export default api;