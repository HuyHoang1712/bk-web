"use client";

import { useState } from "react";

const weekDays = [
  "Thứ 2",
  "Thứ 3",
  "Thứ 4",
  "Thứ 5",
  "Thứ 6",
  "Thứ 7",
  "Chủ Nhật",
];

type ChannelKey = "email" | "push" | "sms";
type Frequency = "realtime" | "daily" | "weekly" | "custom";

export default function NotificationSettingsPage() {
  const [activeChannels] = useState<ChannelKey[]>(["push", "sms"]);
  const [frequency, setFrequency] = useState<Frequency>("weekly");

  const [channelsConfig, setChannelsConfig] = useState({
    email: { enabled: true, value: "nguyervnana@example.com" },
    push: { enabled: true, value: "Thiết bị di động Samsung S…" },
    sms: { enabled: true, value: "+84 901 234 567" },
  });

  const [weeklyDays, setWeeklyDays] = useState<string[]>(["Thứ 2", "Thứ 3", "Thứ 4"]);
  const [time, setTime] = useState({ hour: "08", minute: "00" });
  const [timezone, setTimezone] = useState("GMT+7 Việt Nam");
  const [mutedAll, setMutedAll] = useState(false);

  const toggleDay = (day: string) => {
    setWeeklyDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleChannel = (key: ChannelKey) => {
    setChannelsConfig((prev) => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Thông tin hiện tại */}
        <section className="rounded-2xl bg-white px-6 py-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-700">
                Thông tin hiện tại
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Đang dùng cài đặt cá nhân
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Kênh đang bật:</span>
                <div className="flex gap-1">
                  {activeChannels.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-medium text-indigo-700"
                    >
                      {c === "email" && "Email"}
                      {c === "push" && "In-app"}
                      {c === "sms" && "SMS"}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <span className="text-slate-500">Tần suất:</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700">
                  Hàng tuần
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Cấu hình kênh thông báo */}
        <section className="rounded-2xl bg-white px-6 py-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700">
            Cấu hình kênh thông báo
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Chọn kênh bạn muốn nhận thông báo.
          </p>

          <div className="mt-4 space-y-3">
            {(
              [
                ["email", "Email"],
                ["push", "In-app/Push"],
                ["sms", "SMS"],
              ] as [ChannelKey, string][]
            ).map(([key, label]) => {
              const c = channelsConfig[key];
              return (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    {/* Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleChannel(key)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition
                        ${
                          c.enabled
                            ? "bg-indigo-500"
                            : "bg-slate-300"
                        }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition
                          ${c.enabled ? "translate-x-4" : "translate-x-1"}
                        `}
                      />
                    </button>

                    <div>
                      <div className="text-sm font-medium text-slate-800">
                        {label}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <input
                      type="text"
                      value={c.value}
                      onChange={(e) =>
                        setChannelsConfig((prev) => ({
                          ...prev,
                          [key]: { ...prev[key], value: e.target.value },
                        }))
                      }
                      className="w-56 rounded-lg border border-indigo-100 bg-white px-3 py-1.5 text-xs text-slate-800 outline-none ring-indigo-200 focus:ring"
                    />
                    <button className="text-[11px] font-medium text-emerald-600">
                      Đã xác minh
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cấu hình tần suất */}
        <section className="rounded-2xl bg-white px-6 py-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700">
            Cấu hình tần suất thông báo
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Chọn tần suất bạn muốn nhận thông báo.
          </p>

          {/* Radio tần suất */}
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {[
              ["realtime", "Ngay lập tức"],
              ["daily", "Hằng ngày"],
              ["weekly", "Hằng tuần"],
              ["custom", "Tùy chỉnh"],
            ].map(([value, label]) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="frequency"
                  value={value}
                  checked={frequency === value}
                  onChange={() => setFrequency(value as Frequency)}
                  className="h-4 w-4 accent-indigo-500"
                />
                <span className="text-slate-700 text-sm">{label}</span>
              </label>
            ))}
          </div>

          {/* Phần weekly config */}
          {frequency === "weekly" && (
            <div className="mt-6 space-y-4 border-t border-slate-100 pt-4">
              <div className="text-xs font-medium text-slate-600">
                Chọn các ngày trong tuần
              </div>
              <div className="flex flex-wrap gap-2">
                {weekDays.map((day) => {
                  const selected = weeklyDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition
                        ${
                          selected
                            ? "border-indigo-500 bg-indigo-500 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300"
                        }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                {/* Giờ */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Chọn thời gian:</span>
                  <input
                    type="text"
                    maxLength={2}
                    value={time.hour}
                    onChange={(e) =>
                      setTime((t) => ({ ...t, hour: e.target.value }))
                    }
                    className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center outline-none ring-indigo-200 focus:ring"
                  />
                  <span>:</span>
                  <input
                    type="text"
                    maxLength={2}
                    value={time.minute}
                    onChange={(e) =>
                      setTime((t) => ({ ...t, minute: e.target.value }))
                    }
                    className="w-12 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center outline-none ring-indigo-200 focus:ring"
                  />
                </div>

                {/* Múi giờ */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Múi giờ:</span>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none ring-indigo-200 focus:ring"
                  >
                    <option>GMT+7 Việt Nam</option>
                    <option>GMT+8 Singapore</option>
                    <option>GMT+9 Japan</option>
                  </select>
                </div>
              </div>

              <p className="mt-2 text-[11px] text-slate-500">
                Hệ thống sẽ gửi thông báo vào các ngày và vào giờ bạn chọn. Áp
                dụng cho các loại thông báo: nhắc lịch, thay đổi, sự kiện.
              </p>
            </div>
          )}
        </section>

        {/* Tùy chọn chung */}
        <section className="rounded-2xl bg-white px-6 py-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-700">
                Tùy chọn chung
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Tắt toàn bộ thông báo
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMutedAll((v) => !v)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition
                ${mutedAll ? "bg-slate-400" : "bg-indigo-500"}`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition
                  ${mutedAll ? "translate-x-1" : "translate-x-5"}`}
              />
            </button>
          </div>
        </section>

        {/* Footer buttons */}
        <section className="flex items-center justify-between">
          <div className="flex gap-3 text-sm">
            <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-50">
              Hủy
            </button>
            <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-50">
              Khôi phục mặc định
            </button>
          </div>

          <button className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">
            Lưu
          </button>
        </section>
      </div>
    </div>
  );
}
