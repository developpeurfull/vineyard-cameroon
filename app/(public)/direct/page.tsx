export default function DirectPage() {
  return (
    <div className="py-10 px-6 max-w-7xl mx-auto">
      <h1 className="font-headline text-4xl font-bold text-[#431076] mb-6">Culte en Direct</h1>
      <div className="aspect-video bg-[#1e1a21] rounded-2xl flex items-center justify-center shadow-2xl mb-6">
        <div className="text-center text-white">
          <div className="text-6xl mb-4">▶</div>
          <p className="font-headline text-xl">Prochain culte : Dimanche 09h00</p>
          <p className="text-white/60 text-sm mt-2">Le direct démarrera automatiquement</p>
        </div>
      </div>
    </div>
  );
}
