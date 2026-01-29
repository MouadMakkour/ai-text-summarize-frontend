import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const summarizeText = async (text: string) => {
  const response = await axios.post(`${API_URL}/summarize`, { text });
  return response.data.summary;
};