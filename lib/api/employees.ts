import { apiClientFetch } from "./client";
import type { Paginated } from "./types";

export interface ApiEmployee {
  uuid: string;
  department_uuid: string | null;
  employee_number: string | null;
  fname: string;
  lname: string;
  full_name: string;
  role_type: string;
  specialization: string | null;
  phone: string | null;
  email: string | null;
  hire_date: string | null;
  is_active: boolean;
  department?: { uuid: string; name: string } | null;
}

export interface ApiLeaveRequest {
  uuid: string;
  employee_uuid: string;
  type: string;
  start_date: string;
  end_date: string;
  days_count: number;
  status: string;
  employee?: ApiEmployee;
}

export function fetchEmployees(page = 1): Promise<Paginated<ApiEmployee>> {
  return apiClientFetch(`/employees?page=${page}&per_page=50`);
}

export function fetchDoctors(): Promise<Paginated<ApiEmployee>> {
  return apiClientFetch("/employees/doctors?per_page=50");
}

export function fetchLeaveRequests(): Promise<Paginated<ApiLeaveRequest>> {
  return apiClientFetch("/leave-requests?per_page=20");
}

export function createEmployee(payload: {
  fname: string;
  lname: string;
  role_type: string;
  specialization?: string;
  license_number?: string;
  phone?: string;
  email?: string;
}): Promise<{ data: ApiEmployee }> {
  return apiClientFetch(`/employees`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
