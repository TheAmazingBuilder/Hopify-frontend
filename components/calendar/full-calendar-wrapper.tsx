"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointments } from "@/lib/api/appointments";
import "./calendar.css";
import { Video, AlertTriangle, Clock } from "lucide-react";

export default function FullCalendarWrapper() {
  const { data } = useQuery({ queryKey: ["appointments", "calendar"], queryFn: () => fetchAppointments(1) });
  const events = (data?.data ?? []).map((apt) => ({
    id: apt.uuid,
    title: apt.patient ? `${apt.patient.fname} ${apt.patient.lname}`.trim() : "Appointment",
    start: apt.start_time,
    end: apt.end_time,
    extendedProps: { type: apt.type === "video" ? "video" : "consultation", room: "-" },
  }));
;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6 transition-colors">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        initialDate={new Date().toISOString().slice(0, 10)}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        editable={true}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={true}
        nowIndicator={true}
        slotMinTime="08:00:00"
        slotMaxTime="20:00:00"
        allDaySlot={false}
        height="750px"
        eventContent={(eventInfo) => {
          const { type, room } = eventInfo.event.extendedProps;
          return (
            <div className={`w-full h-full p-2 border-l-4 rounded-r-lg overflow-hidden flex flex-col justify-between ${
              type === 'urgent' ? 'bg-rose-500/10 border-rose-500 text-rose-700' :
              type === 'video' ? 'bg-indigo-500/10 border-indigo-500 text-indigo-700' :
              'bg-teal-500/10 border-teal-500 text-teal-700'
            }`}>
              <div className="flex items-center justify-between gap-1">
                 <span className="text-[10px] font-black truncate">{eventInfo.event.title}</span>
                 {type === 'video' ? <Video className="w-2.5 h-2.5" /> : 
                  type === 'urgent' ? <AlertTriangle className="w-2.5 h-2.5" /> : 
                  <Clock className="w-2.5 h-2.5" />}
              </div>
              <div className="text-[8px] font-bold opacity-60 truncate">
                 {room}
              </div>
            </div>
          );
        }}
      />
    </div>
  );
}
