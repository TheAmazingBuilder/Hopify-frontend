import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export interface ApiLabOrder {
  uuid: string;
  order_number: string;
  status: string;
  priority: string;
  created_at: string;
  patient?: ApiPatient;
  ordered_by?: { fname: string; lname: string } | null;
  items?: Array<{ test_name?: string; name?: string }>;
}

export function fetchLabOrders(page = 1): Promise<Paginated<ApiLabOrder>> {
  return apiClientFetch(`/lab-orders?page=${page}&per_page=50`);
}
