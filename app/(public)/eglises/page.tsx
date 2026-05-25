import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Clock, User, Heart, Navigation } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trouver une Église",
  description: "Trouvez une église Vineyard près de chez vous au Cameroun.",
};

const CHURCHES = [
  { name: "Vineyard Douala", pastor: "Pasteur Samuel Eto'o", address: "Boulevard de la Liberté, Akwa", schedule: "Dimanche: 09:00 & 11:30", city: "Douala", img: "/images/placeholder-event-1.svg" },
  { name: "Vineyard Yaoundé Central", pastor: "Pasteur Jean-Marie Atangana", address: "Quartier Bastos, Rue de l'Ambassade", schedule: "Dimanche: 10:00", city: "Yaoundé", img: "/images/placeholder-event-2.svg" },
  { name: "Vineyard Kribi", pastor: "Missionnaire Lucas Meyer", address: "Plage de Mpalla, Près du Port", schedule: "Samedi: 17:00", city: "Sud", img: "/images/placeholder-event-3.svg" },
];

export default function ChurchesPage() {
  return (
    <>
      <header className="py-14 px-6 bg-[#fff7ff]">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-headline font-extrabold text-5xl md:text-6xl text-[#431076] leading-tight mb-4">
            Trouver une Église <span className="italic text-[#755b00]">Vineyard</span>
          </h1>
          <p className="text-[#4b4451] text-lg font-light max-w-2xl leading-relaxed">
            Rejoignez une communauté locale pour vivre la louange, la fraternité et le service au cœur du Cameroun.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        {/* Barre de recherche */}
        <div className="mb-10 bg-white p-4 md:p-5 rounded-2xl shadow-lg border border-[#cdc3d2]/30 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c7482]" />
            <input className="w-full pl-11 pr-4 py-4 bg-[#f9f1fa] border-none rounded-xl focus:ring-2 focus:ring-[#431076] text-sm placeholder:text-[#7c7482]" placeholder="Rechercher par ville ou quartier..." type="text" />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <select className="flex-1 md:w-44 py-4 px-4 bg-[#f9f1fa] border-none rounded-xl text-sm font-label font-semibold ring-1 ring-[#cdc3d2]">
              <option>Toutes les Régions</option>
              <option>Littoral</option>
              <option>Centre</option>
              <option>Sud</option>
            </select>
            <button className="bg-[#431076] text-white px-7 py-4 rounded-xl font-label font-bold shadow-xl hover:bg-[#5b2d8e] transition-colors text-sm flex items-center gap-2">
              <Search size={14} /> Filtrer
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Carte */}
          <section className="lg:col-span-5 order-2 lg:order-1">
            <div className="sticky top-24 bg-[#eee6ef] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <div className="relative aspect-4/5">
                <Image src="/images/placeholder-hero.svg" alt="Carte du Cameroun" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover opacity-70" />
                {/* Pins */}
                {[
                  { top: "25%", left: "33%", label: "Yaoundé Central", color: "bg-[#431076]" },
                  { top: "67%", left: "25%", label: "Vineyard Douala", color: "bg-[#431076]" },
                  { top: "75%", left: "50%", label: "Vineyard Kribi", color: "bg-[#755b00]" },
                ].map(({ top, left, label, color }) => (
                  <div key={label} className="absolute group cursor-pointer" style={{ top, left }}>
                    <div className={`${color} text-white p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform flex items-center justify-center`}>
                      <MapPin size={12} fill="white" />
                    </div>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-white px-3 py-1 rounded-lg text-xs font-label font-bold shadow-xl whitespace-nowrap">{label}</div>
                  </div>
                ))}
                {/* Légende */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-sm">
                  <div className="flex items-center gap-2 mb-1"><span className="w-3 h-3 rounded-full bg-[#431076] inline-block" /><span className="text-xs font-label font-semibold">Églises Établies</span></div>
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#755b00] inline-block" /><span className="text-xs font-label font-semibold">Points de Mission</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* Liste */}
          <section className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            {CHURCHES.map(({ name, pastor, address, schedule, city, img }) => (
              <article key={name} className="bg-white p-5 rounded-2xl flex flex-col md:flex-row gap-5 shadow-lg hover:shadow-xl transition-shadow border border-transparent hover:border-[#431076]/10 group">
                <div className="w-full md:w-44 h-44 rounded-xl overflow-hidden relative shrink-0">
                  <Image src={img} alt={name} fill sizes="(max-width: 768px) 100vw, 176px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-2 left-2 bg-[#755b00] text-white px-2 py-1 rounded text-[10px] font-label font-bold uppercase tracking-wider">{city}</div>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-headline font-bold text-xl text-[#431076] mb-1">{name}</h2>
                    <p className="text-[#4b4451] font-label font-medium mb-3 flex items-center gap-2 text-sm">
                      <User size={13} className="text-[#755b00]" /> {pastor}
                    </p>
                    <div className="space-y-1.5 mb-3">
                      <div className="flex items-center gap-2 text-sm text-[#4b4451]">
                        <MapPin size={13} className="text-[#755b00] shrink-0" /><span>{address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#4b4451]">
                        <Clock size={13} className="text-[#755b00] shrink-0" /><span>{schedule}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <Link href="#" className="flex items-center gap-2 text-[#431076] font-label font-bold text-sm hover:underline">
                      <Navigation size={13} /> S&apos;y rendre
                    </Link>
                    <button className="p-2 rounded-full bg-[#f9f1fa] hover:bg-[#efdbff] transition-colors">
                      <Heart size={14} className="text-[#431076]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
