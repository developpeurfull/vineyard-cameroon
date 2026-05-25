// Layout back-office admin — avec sidebar admin
// TODO: Ajouter protection de route (rôle ADMIN requis)
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* <AdminSidebar /> */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
