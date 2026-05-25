import Image from "next/image";
import { Search, Download, Play, RotateCcw, RotateCw, Calendar, Clock, BookOpen, Mic } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sermons & Ressources",
  description: "Bibliothèque de sermons et ressources spirituelles de Vineyard Cameroun.",
};

const SERMONS = [
  { img: "/images/placeholder-event-1.svg", serie: "Identité", date: "12 Mai 2024", duration: "42 min", title: "Bâtir sur le Roc : La Foi au Quotidien", pastor: "Pasteur Jean-Paul" },
  { img: "/images/placeholder-event-2.svg", serie: "Le Royaume", date: "05 Mai 2024", duration: "38 min", title: "Le Cœur du Père : Une Parabole pour Aujourd'hui", pastor: "Pasteur Marie N." },
  { img: "/images/placeholder-event-3.svg", serie: "Saint Esprit", date: "28 Avr 2024", duration: "51 min", title: "Vivre par l'Esprit au Cameroun", pastor: "Dr. Samuel E." },
  { img: "/images/placeholder-hero.svg", serie: "Fondations", date: "21 Avr 2024", duration: "45 min", title: "La Grâce qui Transforme", pastor: "Pasteur Jean-Paul" },
  { img: "/images/placeholder-sermon.svg", serie: "Prière", date: "14 Avr 2024", duration: "33 min", title: "Prier avec Audace", pastor: "Pasteur Marie N." },
  { img: "/images/placeholder-event-1.svg", serie: "Identité", date: "07 Avr 2024", duration: "40 min", title: "Qui Suis-Je en Christ ?", pastor: "Dr. Samuel E." },
];

export default function SermonsPage() {
  return (
    <>
      {/* Hero featured */}
      <section className="px-6 pt-10 pb-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-[#431076] min-h-[340px] flex flex-col shadow-2xl">
          <div className="absolute inset-0">
            <Image src="/images/placeholder-hero.svg" alt="Étude Biblique" fill sizes="100vw" className="object-cover opacity-40" />
            <div className="absolute inset-0 bg-linear-to-r from-[#431076] via-[#431076]/80 to-transparent" />
          </div>
          <div className="relative z-10 p-8 md:p-14 flex flex-col justify-center gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#fed255] text-[#735a00] rounded-full text-xs font-label font-semibold uppercase w-fit">
              <BookOpen size={12} /> Dernière Étude Biblique
            </div>
            <h2 className="font-headline text-3xl md:text-5xl text-white font-extrabold leading-tight">
              La Théologie de <br /><em className="italic text-[#ffe08e]">l&apos;Hospitalité Radicale</em>
            </h2>
            <p className="text-white/80 text-base max-w-xl font-light leading-relaxed">
              Plongez dans l&apos;étude approfondie de l&apos;Évangile selon Luc et découvrez comment accueillir le Royaume de Dieu au cœur de nos communautés camerounaises.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="bg-white text-[#431076] px-7 py-3 rounded-lg font-label font-bold hover:bg-[#f9f1fa] transition-colors text-sm flex items-center gap-2">
                <Play size={14} fill="#431076" /> Écouter
              </button>
              <button className="bg-[#5b2d8e]/40 border border-white/20 text-white px-6 py-3 rounded-lg font-label font-semibold hover:bg-[#5b2d8e]/60 transition-colors text-sm flex items-center gap-2">
                <Download size={14} /> Notes PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="max-w-7xl mx-auto px-6 mb-8 sticky top-16 z-40">
        <div className="bg-[#fff7ff]/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-[#e8e0e9] flex flex-col md:flex-row gap-3 items-center">
          <div className="flex-1 w-full relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#431076]" />
            <input className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border-none ring-1 ring-[#cdc3d2] focus:ring-2 focus:ring-[#431076] text-sm" placeholder="Rechercher par thème, verset ou orateur..." type="text" />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            {["Série", "Thème", "Année"].map((f) => (
              <select key={f} className="bg-[#f9f1fa] border-none rounded-lg text-sm font-label font-medium px-4 py-3 ring-1 ring-[#cdc3d2] flex-1 md:flex-none">
                <option>{f}</option>
              </select>
            ))}
          </div>
        </div>
      </section>

      {/* Bibliothèque */}
      <section className="max-w-7xl mx-auto px-6 mb-14">
        <h3 className="font-headline text-3xl font-bold text-[#431076] mb-2">Bibliothèque de Sermons</h3>
        <p className="text-[#7c7482] text-sm mb-7">Explorez nos ressources spirituelles pour votre croissance.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERMONS.map(({ img, serie, date, duration, title, pastor }) => (
            <div key={title} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-[#e8e0e9]">
              <div className="relative aspect-video overflow-hidden">
                <Image src={img} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] text-white font-label font-bold uppercase tracking-widest">{serie}</span>
                </div>
                <button className="absolute inset-0 m-auto w-12 h-12 bg-[#fed255] rounded-full flex items-center justify-center text-[#735a00] opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Play size={18} fill="#735a00" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-[#7c7482] mb-2">
                  <span className="flex items-center gap-1"><Calendar size={11} /> {date}</span>
                  <span className="text-[#e8e0e9]">•</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {duration}</span>
                </div>
                <h4 className="font-headline text-lg font-bold text-[#1e1a21] mb-3 group-hover:text-[#431076] transition-colors leading-snug">{title}</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#efdbff] flex items-center justify-center text-[#431076] text-xs font-bold">{pastor.split(" ").pop()?.charAt(0)}</div>
                    <span className="text-sm text-[#4b4451]">{pastor}</span>
                  </div>
                  <button className="text-[#431076] hover:text-[#755b00] transition-colors">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button className="px-8 py-3 bg-[#eee6ef] text-[#431076] font-label font-bold rounded-lg hover:bg-[#efdbff] transition-colors text-sm">Charger plus de sermons</button>
        </div>
      </section>

      {/* Podcasts */}
      <section className="max-w-7xl mx-auto px-6 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#f9f1fa] rounded-3xl p-8 md:p-12">
          <div>
            <h3 className="font-headline text-3xl font-bold text-[#431076] mb-4">Écoutez partout</h3>
            <p className="text-[#4b4451] text-base leading-relaxed mb-7">Emportez la parole de Dieu partout avec vous. Nos sermons sont disponibles sur toutes vos plateformes préférées.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="flex items-center gap-2 px-5 py-3 bg-[#1DB954] text-white rounded-full hover:scale-105 transition-transform text-sm font-label font-semibold">
                <Mic size={14} /> Spotify
              </a>
              <a href="#" className="flex items-center gap-2 px-5 py-3 bg-white border border-[#cdc3d2] text-[#1e1a21] rounded-full hover:scale-105 transition-transform text-sm font-label font-semibold">
                <Mic size={14} /> Apple Podcasts
              </a>
            </div>
          </div>
          <div className="relative bg-white p-5 rounded-2xl shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden relative bg-[#eee6ef]">
                <Image src="/images/placeholder-sermon.svg" alt="Podcast" fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="h-1 bg-[#e8e0e9] rounded-full w-full mb-3"><div className="h-1 bg-[#431076] rounded-full w-2/3" /></div>
                <div className="flex justify-between text-[10px] font-mono text-[#7c7482] mb-3"><span>12:45</span><span>42:00</span></div>
                <div className="flex items-center justify-center gap-5">
                  <button className="text-[#4b4451] hover:text-[#431076] transition-colors"><RotateCcw size={18} /></button>
                  <button className="w-11 h-11 bg-[#431076] rounded-full flex items-center justify-center text-white hover:bg-[#5b2d8e] transition-colors shadow-lg">
                    <Play size={18} fill="white" />
                  </button>
                  <button className="text-[#4b4451] hover:text-[#431076] transition-colors"><RotateCw size={18} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
