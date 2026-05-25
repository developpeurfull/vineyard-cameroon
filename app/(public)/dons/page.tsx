export default function DonsPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto text-center">
      <h1 className="font-headline text-4xl font-bold text-[#431076] mb-4">Faire un Don</h1>
      <p className="text-[#4b4451] mb-10 font-light">Soutenez la mission de Vineyard Cameroun. Chaque don contribue à l&apos;expansion du Royaume de Dieu.</p>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[1000, 5000, 10000, 25000, 50000, 100000].map((amt) => (
          <button key={amt} className="py-3 rounded-xl border-2 border-[#cdc3d2] hover:border-[#431076] hover:bg-[#f9f1fa] font-label font-bold text-sm transition-all">{amt.toLocaleString("fr-FR")} XAF</button>
        ))}
      </div>
      <div className="space-y-4">
        <button className="w-full bg-[#fed255] text-[#735a00] py-4 rounded-xl font-label font-bold text-base hover:bg-[#ffe08e] transition-colors">📱 MTN Mobile Money</button>
        <button className="w-full bg-[#ff6600] text-white py-4 rounded-xl font-label font-bold text-base hover:opacity-90 transition-colors">🟠 Orange Money</button>
        <button className="w-full bg-[#431076] text-white py-4 rounded-xl font-label font-bold text-base hover:bg-[#5b2d8e] transition-colors">💳 Carte Bancaire</button>
      </div>
    </div>
  );
}
