import ClientGuard from "./ClientGuard";

export default function ProtectedLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <ClientGuard>{children}</ClientGuard>;
}
