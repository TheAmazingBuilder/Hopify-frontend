export interface ApiUser {
  uuid: string;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
  employee_uuid: string | null;
  created_at: string | null;
}

export interface ApiTenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
}

export interface AuthResponse {
  token: string;
  token_type: "Bearer";
  user: ApiUser;
  tenant: ApiTenant;
}

export interface Paginated<T> {
  data: T[];
  links?: Record<string, string | null>;
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface ApiPatient {
  uuid: string;
  mrn: string;
  fname: string;
  lname: string;
  full_name?: string;
  email: string | null;
  phone: string | null;
  dob: string | null;
  gender: string | null;
  blood_type?: string | null;
  city?: string | null;
  status?: string | null;
  created_at: string | null;
  allergies?: Array<{ allergen?: string; name?: string }>;
  antecedents?: Array<{ condition?: string; name?: string; description?: string }>;
  insurances?: Array<{ provider?: string; policy_number?: string }>;
}

export interface ApiAppointment {
  uuid: string;
  patient_uuid: string;
  doctor_uuid: string;
  start_time: string;
  end_time: string;
  status: string;
  type: string | null;
  reason: string | null;
}

export interface DashboardKpis {
  hospitalized_patients: number;
  admissions_today: number;
  discharges_today: number;
  bed_occupancy_rate: number;
  appointments_today: {
    total: number;
    confirmed: number;
    pending: number;
    cancelled: number;
  };
  consultations_today: number;
  lab_pending: number;
  revenue_today: number;
  staff_on_shift_today: number;
}

export interface DashboardAlert {
  level: "critical" | "warning";
  type: string;
  message: string;
}

export interface TodayAppointment {
  uuid: string;
  start_time: string;
  end_time: string;
  status: string;
  type: string | null;
  patient: { uuid: string; name: string; mrn: string } | null;
  doctor: { uuid: string; name: string } | null;
}
