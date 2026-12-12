import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 12_000,
  headers: { "Content-Type": "application/json" },
});

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}

export async function sendContactMessage(
  payload: ContactMessage,
): Promise<void> {
  await api.post("/contact", payload);
}
