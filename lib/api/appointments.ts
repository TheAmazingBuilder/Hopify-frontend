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

export function createAppointment(payload: {
  patient_uuid: string;
  doctor_uuid: string;
  start_time: string;
  end_time: string;
  type?: string;
  reason?: string;
}): Promise<{ data: ApiAppointmentFull }> {
  return apiClientFetch(`/appointments`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
