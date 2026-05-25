// Layout espace membre — avec sidebar membre
// TODO: Ajouter protection de route (auth requise)
export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* <MemberSidebar /> */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
