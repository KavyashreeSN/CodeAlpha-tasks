import api from "./axios.js";

// Submit a contact form message to the backend
export const sendContactMessage = async (payload) => {
  const { data } = await api.post("/contact", payload);
  return data;
};
