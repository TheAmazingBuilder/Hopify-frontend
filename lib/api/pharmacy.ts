import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export interface ApiMedication {
  uuid: string;
  name: string;
  generic_name: string | null;
  form: string | null;
  unit: string | null;
}

export interface ApiInventoryItem {
  uuid: string;
  medication_uuid: string;
  batch_number: string | null;
  quantity: number;
  unit_cost: number;
  reorder_level: number;
  is_low_stock: boolean;
  expires_at: string | null;
  supplier: string | null;
  medication?: ApiMedication;
}

export interface ApiPrescription {
  uuid: string;
  prescription_number: string;
  status: string;
  created_at: string;
  patient?: ApiPatient;
  items?: Array<{ medication?: ApiMedication }>;
}

export function fetchInventory(page = 1): Promise<Paginated<ApiInventoryItem>> {
  return apiClientFetch(`/medication-inventory?page=${page}&per_page=50`);
}

export function fetchPrescriptions(page = 1): Promise<Paginated<ApiPrescription>> {
  return apiClientFetch(`/prescriptions?page=${page}&per_page=10`);
}

export function createMedicationTransaction(payload: {
  medication_uuid: string;
  type: "in" | "out" | "adjustment" | "return" | "expired";
  quantity: number;
  reference_type?: string;
  notes?: string;
  created_by_uuid: string;
}): Promise<unknown> {
  return apiClientFetch(`/medication-transactions`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
