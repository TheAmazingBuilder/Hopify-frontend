"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPatients } from "@/lib/api/patients";
import { fetchDoctors } from "@/lib/api/employees";
import { fetchBeds } from "@/lib/api/dashboard";
import { admitPatient } from "@/lib/api/hospitalization";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { BedDouble, User, Calendar, MapPin, ClipboardList } from "lucide-react";

export default function AdmissionModal() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: patientsData } = useQuery({ queryKey: ["patients", "admission"], queryFn: () => fetchPatients(1), enabled: open });
  const { data: doctorsData } = useQuery({ queryKey: ["doctors"], queryFn: fetchDoctors, enabled: open });
  const { data: bedsData } = useQuery({ queryKey: ["dashboard", "beds"], queryFn: fetchBeds, enabled: open });
  const [form, setForm] = useState({
    patient: "",
    room: "",
    doctor: "",
    reason: "",
    date: new Date().toISOString().split('T')[0],
  });

  const admitMutation = useMutation({
    mutationFn: () =>
      admitPatient({
        patient_uuid: form.patient,
        bed_uuid: form.room,
        admitted_by_uuid: form.doctor,
        attending_doctor_uuid: form.doctor || undefined,
        admission_diagnosis: form.reason,
        admitted_at: form.date,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["hospitalizations"] });
      toast.success(`Patient Admitted!`, {
        description: `The patient has been admitted successfully.`,
      });
      setOpen(false);
    },
    onError: () => toast.error("Admission failed. Please check the form and try again."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    admitMutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
          New Admission
        </button>
      </DialogTrigger>
      <DialogContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-black flex items-center gap-2">
             <BedDouble className="w-6 h-6 text-teal-600" /> Patient Admission
          </DialogTitle>
          <DialogDescription>
            Allocate a bed and confirm the admission details.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
           <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Patient *</label>
              <div className="relative">
                 <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                 <select
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all"
                    value={form.patient}
                    onChange={(e) => setForm({...form, patient: e.target.value})}
                 >
                    <option value="">Select patient</option>
                    {(patientsData?.data ?? []).map((patient) => (
                      <option key={patient.uuid} value={patient.uuid}>{patient.fname} {patient.lname} ({patient.mrn})</option>
                    ))}
                 </select>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Room/Bed *</label>
                 <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <select 
                       required
                       className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all"
                       value={form.room}
                       onChange={(e) => setForm({...form, room: e.target.value})}
                    >
                       <option value="">Select Bed</option>
                       {(bedsData?.data.available ?? []).map((bed) => (
                         <option key={bed.uuid} value={bed.uuid}>{bed.name}{bed.room ? ` - ${bed.room}` : ""}</option>
                       ))}
                    </select>
                 </div>
              </div>
              <div>
                 <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Admission Date</label>
                 <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                       type="date"
                       required
                       className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all"
                       value={form.date}
                       onChange={(e) => setForm({...form, date: e.target.value})}
                    />
                 </div>
              </div>
           </div>

           <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Attending Doctor *</label>
              <select
                 required
                 className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all"
                 value={form.doctor}
                 onChange={(e) => setForm({...form, doctor: e.target.value})}
              >
                 <option value="">Select doctor</option>
                 {(doctorsData?.data ?? []).map((doc) => (
                   <option key={doc.uuid} value={doc.uuid}>Dr. {doc.full_name}</option>
                 ))}
              </select>
           </div>

           <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 mb-1.5 ml-1">Admission Reason</label>
              <div className="relative">
                 <ClipboardList className="absolute left-3 top-4 w-4 h-4 text-slate-400" />
                 <textarea 
                    rows={3}
                    placeholder="E.g. Post-operative recovery, Observation..."
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-teal-500 transition-all resize-none"
                    value={form.reason}
                    onChange={(e) => setForm({...form, reason: e.target.value})}
                 />
              </div>
           </div>

           <DialogFooter className="pt-4 gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button type="submit" disabled={admitMutation.isPending} className="px-8 py-2.5 bg-teal-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-teal-500/20 disabled:opacity-50">{admitMutation.isPending ? "Admitting..." : "Confirm Admission"}</button>
           </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
