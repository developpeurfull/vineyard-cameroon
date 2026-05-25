import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Actualités & Blog",
  description: "Suivez les actualités de nos communautés à travers le Cameroun.",
};

const CATEGORIES = ["Tous", "Événements", "Témoignages", "Ministères", "Vidéos"];

const MORE_ARTICLES = [
  { cat: "LOUANGE", date: "05 OCT 2024", title: "Nouvel album de la Vineyard Louange disponible", img: "/images/placeholder-event-1.svg", cta: "Explorer" },
  { cat: "SPIRITUALITÉ", date: "01 OCT 2024", title: "La puissance de la prière silencieuse", img: "/images/placeholder-event-2.svg", cta: "Lire l'article" },
  { cat: "ANNONCE", date: "28 SEPT 2024", title: "Une nouvelle église Vineyard à Bafoussam", img: "/images/placeholder-event-3.svg", cta: "En savoir plus" },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="px-6 pt-10 pb-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-[#5b2d8e] p-10 md:p-16 shadow-2xl">
          <div className="absolute inset-0 opacity-20">
            <Image src="/images/placeholder-hero.svg" alt="Communauté" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-4 py-1 rounded-full bg-[#fed255] text-[#735a00] font-label text-xs mb-5 uppercase tracking-widest font-semibold">
              Annonces Officielles
            </span>
            <h1 className="font-headline font-extrabold text-4xl md:text-6xl mb-5 leading-tight text-white">
              Vivre la <span className="italic text-[#ffe08e]">Foi</span> au Quotidien
            </h1>
            <p className="text-base text-[#efdbff] opacity-90 leading-relaxed font-light">
              Suivez les actualités de nos communautés à travers le Cameroun. Découvrez comment l&apos;Esprit agit dans nos villes et nos quartiers.
            </p>
          </div>
        </div>
      </section>

      {/* Filtres */}
      <section className="max-w-7xl mx-auto px-6 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-3 flex-wrap">
          {CATEGORIES.map((cat, i) => (
            <button key={cat} className={`px-5 py-2 rounded-full font-label font-semibold text-sm transition-colors ${i === 0 ? "bg-[#fed255] text-[#735a00]" : "bg-[#eee6ef] text-[#4b4451] hover:bg-[#ffe08e]"}`}>{cat}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-white border border-[#cdc3d2] rounded-lg px-3 py-2">
          <Search size={14} className="text-[#7c7482]" />
          <input className="bg-transparent border-none focus:outline-none text-sm text-[#1e1a21] placeholder:text-[#7c7482] w-40" placeholder="Rechercher..." type="text" />
        </div>
      </section>

      {/* Grille bento */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        {/* Article vedette */}
        <article className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="aspect-video overflow-hidden relative">
            <Image src="/images/placeholder-hero.svg" alt="Conférence Nationale" fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-7">
            <div className="flex items-center gap-3 mb-3 text-[#755b00] font-label font-bold text-xs tracking-widest">
              <span>ÉVÉNEMENT</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#cdc3d2]" />
              <span className="text-[#7c7482] font-medium">12 OCTOBRE 2024</span>
            </div>
            <h2 className="font-headline font-bold text-2xl md:text-3xl mb-3 text-[#1e1a21] leading-snug group-hover:text-[#431076] transition-colors">
              Conférence Nationale Vineyard : Cultiver <span className="italic">l&apos;Espérance</span>
            </h2>
            <p className="text-[#4b4451] text-base font-light mb-5 line-clamp-2">
              Rejoignez-nous à Douala pour trois jours d&apos;enseignements profonds et de moments de communion fraternelle intenses...
            </p>
            <Link href="#" className="inline-flex items-center gap-2 font-label font-bold text-[#431076] text-sm group-hover:gap-3 transition-all">
              Lire la suite <ArrowRight size={14} />
            </Link>
          </div>
        </article>

        {/* Articles latéraux */}
        <div className="md:col-span-4 flex flex-col gap-5">
          {[
            { img: "/images/placeholder-event-2.svg", cat: "Communauté", title: "Impact social : Notre engagement à Yaoundé", excerpt: "Bilan des actions menées ce mois-ci par nos équipes locales." },
            { img: "/images/placeholder-event-3.svg", cat: "Jeunesse", title: "Camp d'Été 2024 : Inscriptions Ouvertes", excerpt: "Une semaine pour grandir ensemble dans la foi." },
          ].map(({ img, cat, title, excerpt }) => (
            <article key={title} className="group rounded-2xl bg-[#f9f1fa] p-5 hover:bg-[#f4ebf5] transition-colors cursor-pointer">
              <div className="aspect-video rounded-xl overflow-hidden mb-3 relative">
                <Image src={img} alt={title} fill sizes="33vw" className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-[#755b00] font-label font-bold text-xs uppercase mb-1 block">{cat}</span>
              <h3 className="font-headline font-bold text-base mb-1 text-[#1e1a21]">{title}</h3>
              <p className="text-[#4b4451] text-xs line-clamp-2">{excerpt}</p>
            </article>
          ))}
        </div>

        {/* 3 cartes supplémentaires */}
        {MORE_ARTICLES.map(({ cat, date, title, img, cta }) => (
          <div key={title} className="md:col-span-4 group relative overflow-hidden rounded-2xl bg-white shadow-lg">
            <div className="aspect-video overflow-hidden relative">
              <Image src={img} alt={title} fill sizes="33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#755b00]/10 text-[#755b00] px-3 py-1 rounded-full text-xs font-label font-bold">{cat}</span>
                <span className="text-[#7c7482] text-xs">{date}</span>
              </div>
              <h3 className="font-headline font-bold text-base mb-2 text-[#1e1a21]">{title}</h3>
              <Link href="#" className="text-[#431076] font-label font-bold text-xs inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                {cta} <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Pagination */}
      <section className="max-w-7xl mx-auto px-6 mb-16 flex justify-center">
        <nav className="flex items-center gap-2">
          <button className="w-11 h-11 rounded-lg bg-[#eee6ef] flex items-center justify-center text-[#1e1a21] hover:bg-[#ffe08e] transition-colors">
            <ChevronLeft size={16} />
          </button>
          {["1", "2", "3", "...", "8"].map((p, i) => (
            <button key={i} className={`w-11 h-11 rounded-lg font-label font-bold text-sm transition-colors ${p === "1" ? "bg-[#431076] text-white" : "bg-[#eee6ef] text-[#1e1a21] hover:bg-[#ffe08e]"}`}>{p}</button>
          ))}
          <button className="w-11 h-11 rounded-lg bg-[#eee6ef] flex items-center justify-center text-[#1e1a21] hover:bg-[#ffe08e] transition-colors">
            <ChevronRight size={16} />
          </button>
        </nav>
      </section>
    </>
  );
}
