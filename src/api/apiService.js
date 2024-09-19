import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:5000",
  headers: { "Content-Type": "application/json" },
});

export const generateText = async (prompt, context) => {
  try {
    const response = await apiClient.post("/generate", { prompt, context });
    return response.data;
  } catch (error) {
    console.error("Error generating text:", error);
    throw error;
  }
};
export default apiClient;
