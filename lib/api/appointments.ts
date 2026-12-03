import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export interface ApiAppointmentFull {
  uuid: string;
  start_time: string;
  end_time: string;
  status: string;
  type: string | null;
  reason: string | null;
  patient?: ApiPatient;
  doctor_uuid: string;
}

export function fetchAppointments(page = 1): Promise<Paginated<ApiAppointmentFull>> {
  return apiClientFetch(`/appointments?page=${page}&per_page=50`);
}
