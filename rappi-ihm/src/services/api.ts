import type { StoreItem } from "../data/mockData";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function fetchStoresFromBackend(): Promise<StoreItem[] | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/stores`, {
      headers: { "Content-Type": "application/json" },
    });
    if (!response.ok) {
      throw new Error("Backend no disponible");
    }
    return (await response.json()) as StoreItem[];
  } catch {
    return null;
  }
}