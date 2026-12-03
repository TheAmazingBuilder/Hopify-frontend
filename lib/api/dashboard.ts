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
  };
}> {
  return apiClientFetch("/dashboard/beds");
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
