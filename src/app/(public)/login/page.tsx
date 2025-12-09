"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { loginWithSSO } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();

  async function handleLogin(role: "student" | "tutor" | "coordinator" | "admin") {
    await loginWithSSO(role);
    const redirectTo = searchParams.get("redirect") ?? `/${role}/dashboard`;
    router.replace(redirectTo);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-100 to-slate-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-2xl font-semibold">
          BK Tutor Program
        </h1>
        <p className="mb-6 text-center text-sm text-slate-600">
          Đăng nhập thông qua HCMUT SSO để tiếp tục.
        </p>

        <div className="space-y-3">
          <button
            className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            onClick={() => handleLogin("student")}
          >
            Login via HCMUT SSO (Sinh viên)
          </button>
          <button
            className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            onClick={() => handleLogin("tutor")}
          >
            Login via HCMUT SSO (Tutor)
          </button>
          <button
            className="w-full rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
            onClick={() => handleLogin("coordinator")}
          >
            Login via HCMUT SSO (Coordinator)
          </button>
          <button
            className="w-full rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            onClick={() => handleLogin("admin")}
          >
            Login via HCMUT SSO (Admin)
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Bằng việc đăng nhập, bạn đồng ý với quy định sử dụng hệ thống của HCMUT.
        </p>
      </div>
    </div>
  );
}
