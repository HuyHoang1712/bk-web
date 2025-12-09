"use client";

import { useState, useTransition } from "react";
import type { Session } from "@/lib/mock-data";

interface Props {
  session: Session;
  onBooked?: () => void;
}

export function SessionBookingCard({ session, onBooked }: Props) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const available = session.capacity - session.registered;

  function handleBook() {
    setMessage(null);
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 500));

      if (session.status === "closed") {
        setMessage("Phiên đã đóng, không thể đặt chỗ.");
        return;
      }

      if (session.status === "full" || available <= 0) {
        setMessage(
          "Phiên đã đầy, bạn đã được đưa vào danh sách chờ (waitlist)."
        );
      } else {
        setMessage("Đặt chỗ thành công! Hệ thống sẽ gửi email nhắc lịch.");
      }

      onBooked?.();
    });
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900">{session.title}</h3>
          <p className="text-sm text-slate-600">Tutor: {session.tutorName}</p>
        </div>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700">
          {session.modality === "online" ? "Online" : "Trực tiếp"}
        </span>
      </div>

      <div className="text-sm text-slate-700">
        <p>
          ⏰ {session.date} · {session.timeRange}
        </p>
        <p>📍 {session.location}</p>
        <p>
          👥 {session.registered}/{session.capacity} chỗ
          {available > 0 && (
            <span className="ml-1 text-emerald-600">
              ({available} chỗ trống)
            </span>
          )}
        </p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          disabled={isPending || session.status === "closed"}
          onClick={handleBook}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-60"
        >
          {isPending ? "Đang xử lý..." : "Đặt chỗ"}
        </button>
        <span className="text-xs text-slate-500">
          Trạng thái:{" "}
          {session.status === "open"
            ? "Đang mở"
            : session.status === "full"
            ? "Đã đầy"
            : "Đã đóng"}
        </span>
      </div>

      {message && (
        <div className="mt-2 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-700">
          {message}
        </div>
      )}
    </div>
  );
}
