import { apiClientFetch } from "./client";
import type { DashboardAlert, DashboardKpis, TodayAppointment } from "./types";

export function fetchKpis(): Promise<{ data: DashboardKpis }> {
  return apiClientFetch("/dashboard/kpis");
}

export function fetchAlerts(): Promise<{ data: DashboardAlert[] }> {
  return apiClientFetch("/dashboard/alerts");
}

export function fetchAppointmentsToday(): Promise<{
  data: { appointments: TodayAppointment[]; by_status: Record<string, number> };
}> {
  return apiClientFetch("/dashboard/appointments/today");
}

export function fetchBeds(): Promise<{
  data: {
    total: number;
    by_status: Record<string, number>;
    occupancy_rate: number;
    available: Array<{ uuid: string; name: string; type: string; room: string | null }>;
    by_department: Array<{ name: string; capacity: number; occupied: number }>;
    beds: Array<{
      uuid: string;
      name: string;
      status: string;
      room: string | null;
      department: string;
    }>;
  };
}> {
  return apiClientFetch("/dashboard/beds");
}

export function fetchPharmacySummary(): Promise<{
  data: {
    low_stock: Array<{ uuid: string; medication: string | null; quantity: number; reorder_level: number }>;
    expiring_within_30_days: number;
    inventory_value: number;
    transactions_today: number;
  };
}> {
  return apiClientFetch("/dashboard/pharmacy");
}

export function fetchFinanceSummary(): Promise<{
  data: {
    revenue_today: number;
    revenue_this_month: number;
    outstanding_amount: number;
    invoices_by_status: Record<string, number>;
  };
}> {
  return apiClientFetch("/dashboard/finance");
}

export function fetchHrSummary(): Promise<{
  data: {
    employees_by_role: Record<string, number>;
    on_shift_today: number;
    pending_leave_requests: number;
  };
}> {
  return apiClientFetch("/dashboard/hr");
}

export function fetchClinicalSummary(): Promise<{
  data: {
    consultations_today: number;
    consultations_finalized_today: number;
    lab_orders_by_status: Record<string, number>;
    imaging_pending: number;
  };
}> {
  return apiClientFetch("/dashboard/clinical");
}

export function fetchFeed(): Promise<{
  data: Array<{
    uuid: string;
    action: string;
    model_type: string | null;
    model_uuid: string | null;
    created_at: string | null;
  }>;
}> {
  return apiClientFetch("/dashboard/feed");
}

export function fetchCharts(): Promise<{
  data: {
    admissions_last_7_days: Array<{ date: string; total: number }>;
    appointments_last_7_days: Array<{ date: string; total: number }>;
    revenue_last_7_days: Array<{ date: string; total: number }>;
  };
}> {
  return apiClientFetch("/dashboard/charts");
}
