import { apiClientFetch } from "./client";
import type { Paginated } from "./types";

export interface ApiAuditLog {
  uuid: string;
  action: string;
  model_type: string | null;
  model_uuid: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  ip_address: string | null;
  user?: { uuid: string; name: string; email: string };
  created_at: string | null;
}

export function fetchAuditLogs(page = 1): Promise<Paginated<ApiAuditLog>> {
  return apiClientFetch(`/audit-logs?page=${page}&per_page=50`);
}
