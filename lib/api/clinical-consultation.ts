import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export interface ApiVitalSign {
  uuid: string;
  temperature_celsius: number | null;
  blood_pressure_systolic: number | null;
  blood_pressure_diastolic: number | null;
  heart_rate: number | null;
  weight_kg: number | null;
  recorded_at: string | null;
}

export interface ApiPrescriptionItem {
  uuid: string;
  medication_uuid: string;
  dosage: string;
  frequency: string;
  medication?: { uuid: string; name?: string; generic_name?: string } | null;
}

export interface ApiPrescription {
  uuid: string;
  prescription_number: string | null;
  status: string;
  items?: ApiPrescriptionItem[];
}

export interface ApiConsultation {
  uuid: string;
  patient_uuid: string;
  doctor_uuid: string;
  chief_complaint: string | null;
  history_of_illness: string | null;
  physical_examination: string | null;
  assessment: string | null;
  plan: string | null;
  follow_up_date: string | null;
  is_finalized: boolean;
  consultation_date: string | null;
  patient?: ApiPatient | null;
  doctor?: { uuid: string; fname: string; lname: string } | null;
  vital_signs?: ApiVitalSign[];
  prescriptions?: ApiPrescription[];
}

export function fetchConsultation(uuid: string): Promise<{ data: ApiConsultation }> {
  return apiClientFetch(`/consultations/${uuid}`);
}

export interface UpdateConsultationPayload {
  chief_complaint?: string;
  history_of_illness?: string;
  physical_examination?: string;
  assessment?: string;
  plan?: string;
  follow_up_date?: string | null;
}

export function updateConsultation(
  uuid: string,
  payload: UpdateConsultationPayload
): Promise<{ data: ApiConsultation }> {
  return apiClientFetch(`/consultations/${uuid}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function finalizeConsultation(
  uuid: string,
  finalizedByUuid: string
): Promise<{ data: ApiConsultation }> {
  return apiClientFetch(`/consultations/${uuid}/finalize`, {
    method: "POST",
    body: JSON.stringify({
      consultation_uuid: uuid,
      finalized_by_uuid: finalizedByUuid,
    }),
  });
}

export interface CreatePrescriptionItem {
  medication_uuid: string;
  dosage: string;
  frequency: string;
}

export function createPrescription(payload: {
  patient_uuid: string;
  doctor_uuid: string;
  consultation_uuid: string;
  items: CreatePrescriptionItem[];
}): Promise<{ data: ApiPrescription }> {
  return apiClientFetch(`/prescriptions`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface ApiMedication {
  uuid: string;
  name: string;
  generic_name?: string | null;
}

export function fetchMedications(): Promise<Paginated<ApiMedication>> {
  return apiClientFetch(`/medications?per_page=100`);
}
