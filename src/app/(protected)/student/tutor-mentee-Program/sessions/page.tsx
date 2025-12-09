import { mockSessions } from "@/lib/mock-data";
import { SessionBookingCard } from "@/components/student/SessionBookingCard";

export default function StudentSessionsPage() {
  const sessions = mockSessions;

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold">Tìm kiếm Tutor & Phiên</h1>
          <p className="text-sm text-slate-600">
            Chọn phiên học phù hợp với lịch của bạn, hệ thống sẽ kiểm tra xung
            đột và capacity theo policy.
          </p>
        </div>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-3 text-sm">
          <input
            className="min-w-[200px] flex-1 rounded-lg border border-slate-200 px-3 py-2"
            placeholder="Tìm theo môn học / Tutor..."
          />
          <select className="rounded-lg border border-slate-200 px-3 py-2">
            <option value="">Hình thức: Tất cả</option>
            <option value="online">Online</option>
            <option value="offline">Trực tiếp</option>
          </select>
          <select className="rounded-lg border border-slate-200 px-3 py-2">
            <option value="">Thời gian: Tất cả</option>
            <option value="this-week">Tuần này</option>
            <option value="next-week">Tuần sau</option>
          </select>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {sessions.map((s) => (
          <SessionBookingCard key={s.id} session={s} />
        ))}
      </section>
    </div>
  );
}
