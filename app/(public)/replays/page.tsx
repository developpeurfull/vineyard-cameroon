import Image from "next/image";
export default function ReplaysPage() {
  const replays = [
    { title: "La Puissance de la Résurrection", date: "19 Mai 2024", duration: "52 min" },
    { title: "Marcher dans la Foi", date: "12 Mai 2024", duration: "45 min" },
    { title: "La Puissance de la Louange", date: "05 Mai 2024", duration: "38 min" },
  ];
  return (
    <div className="py-14 px-6 max-w-7xl mx-auto">
      <h1 className="font-headline text-4xl font-bold text-[#431076] mb-3">Archives Vidéo</h1>
      <p className="text-[#4b4451] mb-10 font-light">Revivez les moments forts de nos derniers rassemblements.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {replays.map(({ title, date, duration }) => (
          <div key={title} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="relative aspect-video bg-[#1e1a21]">
              <Image src="/images/placeholder-sermon.svg" alt={title} fill sizes="33vw" className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-2xl group-hover:bg-[#fed255] group-hover:text-[#735a00] transition-all">▶</div>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-headline font-bold text-lg text-[#1e1a21] mb-2">{title}</h3>
              <div className="flex items-center gap-3 text-xs text-[#7c7482]">
                <span>📅 {date}</span><span>•</span><span>⏱ {duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
