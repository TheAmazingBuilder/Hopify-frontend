import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export function fetchPatients(page = 1, search?: string): Promise<Paginated<ApiPatient>> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set("search", search);
  return apiClientFetch(`/patients?${params.toString()}`);
}

export function fetchPatient(uuid: string): Promise<{ data: ApiPatient }> {
  return apiClientFetch(`/patients/${uuid}`);
}
