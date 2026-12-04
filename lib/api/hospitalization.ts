import { apiClientFetch } from "./client";
import type { Paginated } from "./types";

export interface ApiHospitalization {
  uuid: string;
  status: string;
  admission_diagnosis: string | null;
  admitted_at: string | null;
  patient?: { uuid: string; full_name: string; mrn: string } | null;
  bed?: { uuid: string; name: string } | null;
}

export function fetchHospitalizations(status?: string): Promise<Paginated<ApiHospitalization>> {
  const query = status ? `?status=${status}&per_page=100` : "?per_page=100";
  return apiClientFetch(`/hospitalizations${query}`);
}

export function admitPatient(payload: {
  patient_uuid: string;
  bed_uuid: string;
  admitted_by_uuid: string;
  attending_doctor_uuid?: string;
  admission_diagnosis: string;
  admitted_at: string;
}): Promise<{ data: ApiHospitalization }> {
  return apiClientFetch(`/hospitalizations`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function dischargePatient(
  hospitalizationUuid: string,
  payload: { discharge_type: string; discharge_notes?: string; discharge_diagnosis?: string }
): Promise<{ data: ApiHospitalization }> {
  return apiClientFetch(`/hospitalizations/${hospitalizationUuid}/discharge`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
