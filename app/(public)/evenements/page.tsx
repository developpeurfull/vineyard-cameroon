import { ChevronLeft, ChevronRight, Star, MapPin, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calendrier des Événements",
  description: "Découvrez les événements, retraites et rassemblements de Vineyard Cameroun.",
};

const DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const EMPTY_CELLS = 5;
const TOTAL_DAYS = 30;

const EVENTS_BY_DAY: Record<number, { label: string; color: string }[]> = {
  3:  [{ label: "Culte Dominical", color: "bg-[#fed255]/30 border-l-4 border-[#755b00] text-[#735a00]" }],
  5:  [{ label: "Cellule Akwa 19h", color: "bg-[#5b2d8e] text-white" }],
  10: [{ label: "Culte Dominical", color: "bg-[#fed255]/30 border-l-4 border-[#755b00] text-[#735a00]" }],
  15: [{ label: "Conférence Ethos J1", color: "bg-[#431076] text-white" }],
  16: [{ label: "Conférence Ethos J2", color: "bg-[#431076] text-white" }],
  17: [{ label: "Clôture Ethos", color: "bg-[#755b00] text-white" }],
  19: [{ label: "Retraite", color: "bg-white border border-[#755b00] text-[#755b00]" }],
};

const UPCOMING = [
  { month: "Nov", day: "15", title: "Conférence Ethos 2024", lieu: "Douala, Palais des Congrès" },
  { month: "Déc", day: "24", title: "Veillée de Noël", lieu: "Yaoundé, Palais des Congrès" },
];

export default function EventsPage() {
  return (
    <>
      <header className="py-14 px-6 bg-[#fff7ff]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-[#431076] leading-tight mb-4">
            Calendrier des <span className="italic text-[#755b00]">Événements</span>
          </h1>
          <p className="text-[#4b4451] text-lg font-light max-w-2xl">
            Découvrez les moments de communion, de formation et de célébration de notre communauté à travers le Cameroun.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-72 space-y-6 shrink-0">
            <div className="bg-[#f9f1fa] p-5 rounded-2xl shadow-sm">
              <h3 className="font-headline font-bold text-lg text-[#431076] mb-5">Filtrer par</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-label font-semibold uppercase tracking-wider text-[#4b4451] mb-2">Type d&apos;événement</label>
                  <div className="flex flex-wrap gap-2">
                    {["Tous", "Culte", "Retraite", "Conférence", "Cellule"].map((t, i) => (
                      <span key={t} className={`px-3 py-1.5 rounded-full text-xs font-label font-medium cursor-pointer transition-colors ${i === 0 ? "bg-[#5b2d8e] text-white" : "bg-white border border-[#cdc3d2] hover:bg-[#fed255]"}`}>{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-label font-semibold uppercase tracking-wider text-[#4b4451] mb-2">Église Locale</label>
                  <select className="w-full bg-white border-none rounded-lg p-3 text-sm ring-1 ring-[#cdc3d2]">
                    <option>Toutes les régions</option>
                    <option>Douala - Akwa</option>
                    <option>Yaoundé - Bastos</option>
                    <option>Bafoussam</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-headline font-bold text-lg text-[#431076] flex items-center gap-2">
                <Star size={16} className="text-[#755b00]" fill="#755b00" /> Prochains Événements
              </h3>
              {UPCOMING.map(({ month, day, title, lieu }) => (
                <div key={title} className="flex bg-white rounded-xl shadow-sm p-3 hover:translate-x-1 transition-transform cursor-pointer">
                  <div className="w-14 h-14 rounded-lg bg-[#5b2d8e] flex flex-col items-center justify-center text-white shrink-0">
                    <span className="text-[10px] font-label font-bold uppercase">{month}</span>
                    <span className="text-xl font-headline font-bold">{day}</span>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-label font-bold text-sm text-[#431076] leading-tight">{title}</h4>
                    <p className="text-xs text-[#4b4451] mt-1 flex items-center gap-1">
                      <MapPin size={10} className="text-[#755b00]" /> {lieu}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Calendrier */}
          <section className="flex-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-[#431076] p-5 flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="flex items-center gap-3">
                  <button className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"><ChevronLeft size={18} /></button>
                  <h2 className="text-xl font-headline font-bold text-white">Novembre 2024</h2>
                  <button className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"><ChevronRight size={18} /></button>
                </div>
                <div className="flex bg-white/10 p-1 rounded-lg">
                  {["Mois", "Semaine", "Jour"].map((v, i) => (
                    <button key={v} className={`px-4 py-1.5 rounded-md text-sm font-label font-bold transition-colors ${i === 0 ? "bg-[#fed255] text-[#735a00]" : "text-white/70 hover:text-white"}`}>{v}</button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-7 border-b border-[#e8e0e9]">
                {DAYS.map((d) => (
                  <div key={d} className="p-3 text-center text-xs font-label font-bold text-[#4b4451] uppercase tracking-widest">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 auto-rows-[90px]">
                {Array.from({ length: EMPTY_CELLS }).map((_, i) => (
                  <div key={`e-${i}`} className="p-2 border-r border-b border-[#e8e0e9] bg-slate-50/50" />
                ))}
                {Array.from({ length: TOTAL_DAYS }).map((_, i) => {
                  const day = i + 1;
                  const events = EVENTS_BY_DAY[day] || [];
                  return (
                    <div key={day} className="p-2 border-r border-b border-[#e8e0e9] hover:bg-[#f9f1fa] transition-colors overflow-hidden">
                      <span className={`text-xs font-label font-bold ${events.length > 0 ? "text-[#431076]" : "text-[#4b4451]"}`}>{day}</span>
                      {events.map(({ label, color }) => (
                        <div key={label} className={`mt-1 p-1 rounded text-[9px] font-label font-bold leading-tight ${color}`}>{label}</div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA inscription */}
            <div className="mt-6 bg-[#eee6ef] rounded-2xl p-7 flex flex-col md:flex-row items-center justify-between gap-5">
              <div>
                <h3 className="text-xl font-headline font-bold text-[#431076] mb-1">Inscription Rapide</h3>
                <p className="text-[#4b4451] text-sm max-w-md">Vous souhaitez participer à l&apos;un de nos événements ? Inscrivez-vous en quelques secondes.</p>
              </div>
              <div className="flex w-full md:w-auto gap-3">
                <div className="relative grow md:w-56">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7c7482]" />
                  <input className="w-full bg-white border-none rounded-lg pl-9 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#755b00]" placeholder="Votre email" type="email" />
                </div>
                <button className="bg-[#755b00] text-white px-7 py-3 rounded-lg font-label font-bold text-sm hover:bg-[#431076] transition-colors shadow-lg">Valider</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
