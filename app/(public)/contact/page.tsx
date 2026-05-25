export default function ContactPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto">
      <h1 className="font-headline text-4xl font-bold text-[#431076] mb-8">Contact</h1>
      <form className="space-y-5">
        <div><label className="block text-sm font-label font-semibold text-[#4b4451] mb-1">Nom</label><input type="text" className="w-full px-4 py-3 rounded-lg border border-[#cdc3d2] focus:ring-2 focus:ring-[#431076] text-sm" /></div>
        <div><label className="block text-sm font-label font-semibold text-[#4b4451] mb-1">Email</label><input type="email" className="w-full px-4 py-3 rounded-lg border border-[#cdc3d2] focus:ring-2 focus:ring-[#431076] text-sm" /></div>
        <div><label className="block text-sm font-label font-semibold text-[#4b4451] mb-1">Message</label><textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-[#cdc3d2] focus:ring-2 focus:ring-[#431076] text-sm" /></div>
        <button type="submit" className="bg-[#431076] text-white px-8 py-3 rounded-lg font-label font-bold hover:bg-[#5b2d8e] transition-colors">Envoyer</button>
      </form>
    </div>
  );
}
