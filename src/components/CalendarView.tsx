'use client';

import { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

const CATEGORY_COLORS: Record<string, string> = {
  DAILY_NEWS: '#3b82f6',
  UCAPAN: '#8b5cf6',
  AVIQU: '#f97316',
  NAVIMAN: '#eab308',
  KEGIATAN_EKSTERNAL: '#ef4444',
  LAINNYA: '#10b981'
};

export default function CalendarView() {
  const [events, setEvents] = useState<any[]>([]);
  const calendarRef = useRef<any>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/submissions');
      const data = await res.json();
      if (data.submissions) {
        setEvents(data.submissions.map((s: any) => ({
          id: s.id,
          title: s.title,
          start: s.published_at || s.created_at,
          allDay: true,
          backgroundColor: CATEGORY_COLORS[s.category] || '#0B2545',
          borderColor: CATEGORY_COLORS[s.category] || '#0B2545',
          extendedProps: { ...s }
        })));
      }
    } catch (err) {
      console.error('Failed to fetch events:', err);
    }
  };

  return (
    <Card className="p-4 bg-white rounded-2xl shadow-sm border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2 text-[#0B2545]">
          <Calendar className="text-[#3B5BFF]" /> Kalender Konten
        </h2>
      </div>

      <div className="bg-white rounded-xl overflow-hidden border border-gray-100 p-2">
        <style>{`
          .fc-theme-standard td, .fc-theme-standard th { border-color: #f1f5f9; }
          .fc-col-header-cell { padding: 12px 0 !important; background: #f8fafc; }
          .fc-day-today { background: #f0f9ff !important; }
          .fc-event { border-radius: 4px; padding: 2px 4px; font-size: 0.75rem; font-weight: 600; border: none !important; }
          .fc-button-primary { background-color: #0B2545 !important; border-color: #0B2545 !important; text-transform: capitalize; border-radius: 8px !important; }
          .fc-button-primary:hover { background-color: #134074 !important; border-color: #134074 !important; }
          .fc-button-primary:disabled { background-color: #64748b !important; border-color: #64748b !important; }
          .fc-button-active { background-color: #3B5BFF !important; border-color: #3B5BFF !important; }
          .fc-toolbar-title { font-size: 1.25rem !important; font-weight: 700 !important; color: #0f172a; }
        `}</style>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,listMonth'
          }}
          events={events}
          height="700px"
          dayMaxEvents={true}
          eventContent={(arg) => (
            <div className="overflow-hidden text-ellipsis whitespace-nowrap opacity-90 hover:opacity-100 transition-opacity flex items-center gap-1.5" style={{ color: 'white', padding: '2px 4px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0"></div>
              {arg.event.title}
            </div>
          )}
        />
      </div>
    </Card>
  );
}
