"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPatients } from "@/lib/api/patients";
import { createInvoice } from "@/lib/api/billing";
import { apiClientFetch } from "@/lib/api/client";
import type { ApiUser } from "@/lib/api/types";
import { 
  X, Plus, FileText, User, 
  DollarSign, Calendar, CheckCircle2, 
  Loader2, Trash2, ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function CreateInvoiceModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [patientUuid, setPatientUuid] = useState("");
  const [invoiceType, setInvoiceType] = useState("consultation");
  const [items, setItems] = useState([{ description: "", price: "" }]);
  const queryClient = useQueryClient();
  const { data: patientsData } = useQuery({ queryKey: ["patients", "invoice"], queryFn: () => fetchPatients(1), enabled: isOpen });
  const { data: meData } = useQuery({ queryKey: ["me"], queryFn: () => apiClientFetch<{ user: ApiUser }>("/auth/me"), enabled: isOpen });
  const total = items.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);

  const addItem = () => setItems([...items, { description: "", price: "" }]);
  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

  const createMutation = useMutation({
    mutationFn: () =>
      createInvoice({
        patient_uuid: patientUuid,
        type: invoiceType,
        created_by_uuid: meData?.user.uuid ?? "",
        items: items
          .filter((item) => item.description && item.price)
          .map((item) => ({ description: item.description, unit_price: parseFloat(item.price) || 0, quantity: 1 })),
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      setIsOpen(false);
      toast.success("Invoice created!", {
        description: `${response.data.invoice_number} has been generated successfully.`
      });
    },
    onError: () => toast.error("Could not create the invoice. Please check the form."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate();
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-teal-500/25 active:scale-95"
      >
        <Plus className="w-4 h-4" />
        Create Invoice
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={() => setIsOpen(false)}
      />
      
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create New Invoice</h2>
              <p className="text-xs text-slate-500">Generate a billing record for a patient</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Patient Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Select Patient</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select required value={patientUuid} onChange={(e) => setPatientUuid(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all dark:text-slate-200 appearance-none">
                <option value="">Select patient</option>
                {(patientsData?.data ?? []).map((patient) => (
                  <option key={patient.uuid} value={patient.uuid}>{patient.fname} {patient.lname} ({patient.mrn})</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Invoice Date</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" 
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all dark:text-slate-200"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Invoice Type</label>
              <select value={invoiceType} onChange={(e) => setInvoiceType(e.target.value)} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all dark:text-slate-200 appearance-none">
                <option value="consultation">Consultation</option>
                <option value="hospitalization">Hospitalization</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="laboratory">Laboratory</option>
                <option value="imaging">Imaging</option>
                <option value="miscellaneous">Miscellaneous</option>
              </select>
            </div>
          </div>

          {/* Line Items */}
          <div className="space-y-4">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Services & Items</label>
              <button 
                type="button" 
                onClick={addItem}
                className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Add Item
              </button>
            </div>
            
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex gap-3 animate-in slide-in-from-top-2 duration-200">
                  <div className="flex-1">
                    <input
                      required
                      placeholder="Description"
                      value={item.description}
                      onChange={(e) => {
                        const next = [...items];
                        next[index].description = e.target.value;
                        setItems(next);
                      }}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all dark:text-slate-200"
                    />
                  </div>
                  <div className="w-32 relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      required
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={item.price}
                      onChange={(e) => {
                        const next = [...items];
                        next[index].price = e.target.value;
                        setItems(next);
                      }}
                      className="w-full pl-8 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all dark:text-slate-200"
                    />
                  </div>
                  {items.length > 1 && (
                    <button 
                      type="button"
                      onClick={() => removeItem(index)}
                      className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center px-2">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Amount</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">${total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={createMutation.isPending}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white py-4 rounded-2xl font-bold text-sm transition-all shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {createMutation.isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Generate Invoice
                <CheckCircle2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
