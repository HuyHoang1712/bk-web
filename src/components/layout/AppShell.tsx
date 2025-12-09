"use client";

import Image from "next/image"
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
type NavItem = {
  label: string;
  href?: string;           // nếu là mục bấm được
  children?: NavItem[];    // nếu là mục cha chứa con
};
const navByRole: Record<string, NavItem[]> = {
  student: [
    { label: "Hồ sơ mở rộng", href: "/student/extend_profile"},
    { label: "Chương trình tutor-mentee",
      children:[
        { label: "Đăng kí chương trình", href: "/student/tutor-mentee-Program/registrations" },
        { label: "Đăng kí của tôi", href: "student/my-regis" },
        { label: "Tìm kiếm Tutor và phiên", href: "student/find-tutor-session" },
        { label: "Cấu hình thông báo", href: "/student/setting-notification" },

      ]
    },

    { label: "Dashboard", href: "/student/dashboard" },
    { label: "Đăng ký chương trình", href: "/student/program-registration" },
    { label: "Tìm Tutor & Phiên", href: "/student/sessions" },
    { label: "Phiên của tôi", href: "/student/my-sessions" }
  ],
  tutor: [
    { label: "Dashboard", href: "/tutor/dashboard" },
    { label: "Lịch rảnh", href: "/tutor/availability" },
    { label: "Phiên tư vấn", href: "/tutor/sessions" }
  ],
  coordinator: [
    { label: "Dashboard", href: "/coordinator/dashboard" },
    { label: "Hồ sơ mở rộng", href: "/coordinator/extended-profiles" }
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "RBAC", href: "/admin/rbac" }
  ]
};

// export function AppShell({ children }: { children: React.ReactNode }) {
//   const { user, logout } = useAuth();
//   const nav = user ? navByRole[user.role] ?? [] : [];

//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <div className="flex min-h-screen">
//       <aside
//         className={[
//           "flex flex-col bg-slate-900 text-slate-100 transition-all duration-300 overflow-hidden",
//           collapsed ? "w-16" : "w-64"
//         ].join(" ")}
//       >
//         {/* Header + nút toggle */}
//         <div className="flex items-center justify-between border-b border-slate-700 px-3 py-3">
//           {!collapsed && (
//             <div>
//               <div className="text-lg font-semibold">BK Tutor Program</div>
//               {user && (
//                 <div className="mt-1 text-sm text-slate-300">
//                   {user.name} ({user.role})
//                 </div>
//               )}
//             </div>
//           )}

//           <button
//             onClick={() => setCollapsed((v) => !v)}
//             className="ml-auto rounded-md p-2 text-slate-200 hover:bg-slate-800"
//             aria-label="Toggle sidebar"
//           >
//             {collapsed ? "›" : "‹"}
//           </button>
//         </div>

//         {/* Nav */}
//         <nav className="flex-1 space-y-1 px-2 py-3 text-sm">
//           {nav.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-slate-800"
//             >
//               {/* chấm tròn icon placeholder */}
//               <span className="h-2 w-2 rounded-full bg-slate-400" />
//               {!collapsed && <span>{item.label}</span>}
//             </Link>
//           ))}
//         </nav>

//         {/* Logout */}
//         <button
//           onClick={logout}
//           className="m-3 flex items-center justify-center rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
//         >
//           {!collapsed && "Đăng xuất"}
//         </button>
//       </aside>

//       <main className="flex-1 p-6">{children}</main>
//     </div>
//   );
// }

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const nav = user ? navByRole[user.role] ?? [] : [];
  // lưu trạng thái open/close của từng group theo label
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !(prev[label] ?? true) }));
  };
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside className="flex w-64 flex-col bg-slate-900 text-slate-100">
        {/* Header */}
        <div className="border-b border-slate-700 px-4 py-4 bg-sky-700 items-center gap-3">
          
          <div className = "flex flex-row gap-2 mb-2">
            <Image src="/Image/logoBK.png" alt="Logo" width={50} height={50} priority/>
            <div className="text-lg font-semibold">Tutor Program</div>
          </div>
          {user && (
              <div className="text-sm text-slate-100">
                {user.name} ({user.role})
              </div>
            )}
        </div>

        {/* NAV */}
        <nav className="flex-1 space-y-1 px-3 py-4 text-sm">
          {nav.map((item) => {
            const hasChildren = item.children && item.children.length > 0;

            // 1) Mục cha có children 
            if (hasChildren) {
              const isOpen = openGroups[item.label] ?? true;
              return (
                <div key={item.label} className="mt-2">
                  {/* header group – click để đóng/mở */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(item.label)}
                    className="flex w-full items-center justify-between rounded-lg bg-slate px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 hover:bg-slate-800"
                  >
                    <span>{item.label}</span>
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>           

                  {/* các mục con thụt vào bên phải */}
                  {isOpen && ( 
                    <div className="mt-1 space-y-1">
                      {item.children!.map((child) => {
                        const active = child.href && pathname.startsWith(child.href!);
                        return (
                          <Link
                            key={child.href}
                            href={child.href!}
                            className={`block rounded-lg px-5 py-2 text-sm transition
                              ${
                                active
                                  ? "bg-sky-600 text-white shadow-sm" // mục đang chọn
                                  : "text-slate-100 hover:bg-slate-800"
                              }`}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // 2) Mục thường (không có children)
            const active = item.href && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href ?? item.label}
                href={item.href ?? "#"}
                className={`block rounded-lg px-3 py-2 transition
                  ${
                    active
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-100 hover:bg-slate-800"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <button
          onClick={logout}
          className="m-3 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700"
        >
          Đăng xuất
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 bg-slate-50">{children}</main>
    </div>
  );
}
