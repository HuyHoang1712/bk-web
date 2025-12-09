export type SessionStatus = "open" | "full" | "closed";

export interface Session {
  id: string;
  title: string;
  tutorName: string;
  date: string;
  timeRange: string;
  modality: "online" | "offline";
  location: string;
  capacity: number;
  registered: number;
  status: SessionStatus;
}

export const mockSessions: Session[] = [
  {
    id: "S001",
    title: "CTDL & GT - Ôn tập giữa kỳ",
    tutorName: "ThS. Nguyễn Văn A",
    date: "2025-11-20",
    timeRange: "09:00–10:30",
    modality: "offline",
    location: "B4-202",
    capacity: 20,
    registered: 15,
    status: "open"
  },
  {
    id: "S002",
    title: "Lập trình Java - OOP cơ bản",
    tutorName: "SV năm 4 Trần Thị B",
    date: "2025-11-21",
    timeRange: "14:00–15:30",
    modality: "online",
    location: "Google Meet",
    capacity: 30,
    registered: 30,
    status: "full"
  }
];
