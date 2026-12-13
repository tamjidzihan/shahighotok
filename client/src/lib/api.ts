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

export interface ChoiceOption {
  id: string;
  value: string;
  label: string;
  sort_order: number;
  requires_custom_answer: boolean;
}

interface ChoiceOptionsResponse {
  options: ChoiceOption[];
}

export async function getChoiceCategoryOptions(
  categoryName: string,
): Promise<ChoiceOption[]> {
  const response = await api.get<ChoiceOptionsResponse>(
    `/choices/${encodeURIComponent(categoryName)}/`,
  );
  return response.data.options;
}

export async function getDependentChoiceOptions(
  categoryName: string,
  parentOptionId: string,
): Promise<ChoiceOption[]> {
  const response = await api.get<ChoiceOptionsResponse>(
    `/choices/${encodeURIComponent(categoryName)}/${encodeURIComponent(parentOptionId)}/children/`,
  );
  return response.data.options;
}

export async function sendContactMessage(
  payload: ContactMessage,
): Promise<void> {
  await api.post("/contact", payload);
}
