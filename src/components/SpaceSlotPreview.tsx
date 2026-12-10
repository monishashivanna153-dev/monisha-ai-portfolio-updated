import React from 'react';
import { Building2, CheckCircle2, Clock, Calendar, AlertTriangle, XCircle } from 'lucide-react';

interface SpaceSlotPreviewProps {
  compact?: boolean;
}

export const SpaceSlotPreview: React.FC<SpaceSlotPreviewProps> = ({ compact = false }) => {
  const sampleRows = [
    {
      room: 'SVB 104',
      label: 'Lecture Hall · 1st Floor',
      type: 'Classroom',
      status: 'Available' as const,
      note: 'Free 08:30–10:20'
    },
    {
      room: 'SMVB 202',
      label: 'Computing Lab · 2nd Floor',
      type: 'Lab',
      status: 'Occupied' as const,
      note: 'DBMS Lab · 08:30–09:25'
    },
    {
      room: 'SVB 301',
      label: 'Seminar Hall · 3rd Floor',
      type: 'Seminar Hall',
      status: 'Available' as const,
      note: 'Open all morning periods'
    }
  ];

  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-[#070A12] shadow-xl">
      {/* Browser Top Chrome */}
      <div className="px-3.5 py-2.5 bg-[#0B0F19] border-b border-white/[0.08] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80 inline-block" />
        </div>
        <div className="px-2.5 py-0.5 rounded bg-[#05070D] border border-white/[0.07] text-[11px] font-mono text-slate-400 truncate max-w-[240px]">
          spaceslot.onrender.com
        </div>
        <span className="text-[10px] font-mono text-[#06B6D4] whitespace-nowrap hidden sm:inline">
          SVB · SMVB
        </span>
      </div>

      {/* SpaceSlot App Viewport Preview */}
      <div className="bg-slate-50 text-slate-900 p-4 sm:p-5 space-y-3.5">
        {/* App Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-blue-700 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-tight text-slate-900 leading-none">
                SpaceSlot
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                Find Your Space. Save Your Time.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600 tabular-nums">
            <span>Student · Faculty · Admin</span>
            <span className="text-slate-300">|</span>
            <span className="font-semibold text-blue-700">31 Rooms</span>
          </div>
        </div>

        {/* Filter Strip */}
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700">
            <Calendar className="w-3 h-3 text-blue-700 shrink-0" />
            <span className="truncate font-medium">Mon–Fri Grid</span>
          </div>
          <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700 font-mono tabular-nums">
            <Clock className="w-3 h-3 text-blue-700 shrink-0" />
            <span className="truncate">08:30–12:30</span>
          </div>
          <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700">
            <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
            <span className="truncate font-medium">Conflict Audit</span>
          </div>
        </div>

        {/* Availability Preview Table */}
        <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="px-3 py-1.5 bg-slate-100/80 border-b border-slate-200 flex items-center justify-between text-[10px] font-semibold text-slate-600">
            <span>Smart Room Finder · SVB &amp; SMVB Blocks</span>
            <span className="font-mono text-slate-500 tabular-nums">CSV · ICS · PDF</span>
          </div>
          <div className="divide-y divide-slate-200">
            {sampleRows.slice(0, compact ? 2 : 3).map((row) => (
              <div
                key={row.room}
                className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
              >
                <div className="min-w-0">
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {row.room}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">{row.label}</div>
                </div>
                <div className="hidden sm:block text-[10px] text-slate-600 whitespace-nowrap">
                  {row.type}
                </div>
                <div className="text-right shrink-0">
                  {row.status === 'Available' ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-700">
                      <XCircle className="w-3 h-3" />
                      Occupied
                    </span>
                  )}
                  <div className="text-[10px] text-slate-500 font-mono tabular-nums">
                    {row.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
