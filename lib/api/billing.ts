import { apiClientFetch } from "./client";
import type { ApiPatient, Paginated } from "./types";

export interface ApiInvoice {
  uuid: string;
  invoice_number: string;
  type: string;
  status: string;
  total_amount: number;
  paid_amount: number;
  balance_due: number;
  due_date: string | null;
  issued_at: string | null;
  created_at: string;
  patient?: ApiPatient;
}

export function fetchInvoices(page = 1): Promise<Paginated<ApiInvoice>> {
  return apiClientFetch(`/invoices?page=${page}&per_page=50`);
}

export interface ApiInvoiceDetail extends ApiInvoice {
  tax_amount: number;
  items?: Array<{
    uuid: string;
    description: string;
    quantity: number;
    unit_price: number;
    amount: number;
  }>;
}

export function fetchInvoice(uuid: string): Promise<{ data: ApiInvoiceDetail }> {
  return apiClientFetch(`/invoices/${uuid}`);
}

export interface CreateInvoiceItem {
  description: string;
  unit_price: number;
  quantity?: number;
}

export function createInvoice(payload: {
  patient_uuid: string;
  type: string;
  created_by_uuid: string;
  items: CreateInvoiceItem[];
}): Promise<{ data: ApiInvoice }> {
  return apiClientFetch(`/invoices`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function recordPayment(
  invoiceUuid: string,
  payload: { received_by_uuid: string; amount: number; method: string }
): Promise<unknown> {
  return apiClientFetch(`/invoices/${invoiceUuid}/payments`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createTariff(payload: {
  name: string;
  type: string;
  amount?: number;
}): Promise<unknown> {
  return apiClientFetch(`/tariffs`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
