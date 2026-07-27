import CalendarView from '@/components/CalendarView';

export default function TimelinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">Timeline Konten</h1>
        <p className="text-gray-500 text-sm mt-1">Jadwal publikasi konten yang telah disetujui.</p>
      </div>

      <CalendarView />
    </div>
  );
}
