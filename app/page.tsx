// Page d'accueil — Vineyard Cameroun
// Design: Sacred Sanctuary v2 — 01_02_design-system.html

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Download, Video, FileText, MapPin, RotateCcw, RotateCw, Play } from "lucide-react";

const HERO_IMG   = "/images/placeholder-hero.svg";
const SERMON_IMG = "/images/placeholder-sermon.svg";
const EVENT_1    = "/images/placeholder-event-1.svg";
const EVENT_2    = "/images/placeholder-event-2.svg";
const EVENT_3    = "/images/placeholder-event-3.svg";

export default function HomePage() {
  return (
    <>
      <Navbar />
        <main>

          {/* ── HERO ─────────────────────────────────────────────── */}
          <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[#431076]/20 z-10" />
            <Image src={HERO_IMG} alt="Lever de soleil sur le mont Cameroun" fill sizes="100vw" className="object-cover" priority />
            <div className="absolute inset-0 z-20 pointer-events-none" style={{ opacity: 0.03, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
            <div className="relative z-30 text-center px-6 max-w-4xl">
              <h2 className="text-white font-headline text-lg uppercase tracking-[0.3em] mb-3">Bienvenue à la Maison</h2>
              <h1 className="text-white font-headline text-6xl md:text-[5rem] font-extrabold leading-tight mb-6">
                <em>Sacred Sanctuary</em>
              </h1>
              <p className="text-white/90 font-body text-lg max-w-2xl mx-auto mb-8 leading-relaxed font-light">
                Une communauté enracinée dans la grâce, s&apos;épanouissant dans l&apos;amour radical et le service au cœur du Cameroun.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/eglises" className="bg-[#fed255] text-[#735a00] px-8 py-3 rounded-lg font-label font-bold shadow-xl hover:-translate-y-0.5 transition-transform">
                  Nous Rejoindre Dimanche
                </Link>
                <Link href="/ministeres" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-3 rounded-lg font-label font-bold hover:bg-white/20 transition-all">
                  Nos Ministères
                </Link>
              </div>
            </div>
          </section>

          {/* ── L'ADN VINEYARD ───────────────────────────────────── */}
          <section className="py-16 px-8 bg-[#f9f1fa]">
            <div className="max-w-7xl mx-auto">
              <div className="mb-10">
                <h3 className="text-[#755b00] font-headline italic text-xl mb-1">Notre Essence</h3>
                <h2 className="text-[#431076] font-headline text-4xl font-bold">L&apos;ADN Vineyard</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-[#755b00] hover:-translate-y-2 transition-all duration-300">
                  <span className="text-3xl text-[#755b00] mb-4 block">♥</span>
                  <h4 className="font-headline text-xl font-bold text-[#431076] mb-3">Amour Radical</h4>
                  <p className="text-[#4b4451] leading-relaxed text-sm">Nous accueillons chacun sans condition, reflétant l&apos;hospitalité divine à travers des relations authentiques et une compassion active.</p>
                </div>
                <div className="bg-[#431076] text-white p-8 rounded-2xl shadow-xl scale-105 z-10 hover:-translate-y-2 transition-all duration-300">
                  <span className="text-3xl text-[#fed255] mb-4 block">✦</span>
                  <h4 className="font-headline text-xl font-bold mb-3">Croissance Spirituelle</h4>
                  <p className="text-white/80 leading-relaxed text-sm">Cultiver une relation profonde avec Dieu par la prière, l&apos;étude et la pratique quotidienne de la foi dans le monde moderne.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-[#755b00] hover:-translate-y-2 transition-all duration-300">
                  <span className="text-3xl text-[#755b00] mb-4 block">🌍</span>
                  <h4 className="font-headline text-xl font-bold text-[#431076] mb-3">Impact Global</h4>
                  <p className="text-[#4b4451] leading-relaxed text-sm">Étendre le Royaume de Dieu au-delà de nos murs, en répondant aux besoins de notre nation et du monde avec audace.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ── DERNIER MESSAGE ──────────────────────────────────── */}
          <section className="py-16 px-8 bg-[#fff7ff] relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#755b00]/10 rounded-full blur-3xl" />
                <div className="relative bg-[#f4ebf5] p-4 rounded-3xl shadow-2xl">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                    <Image src={SERMON_IMG} alt="Dernier Message" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="mt-5 px-2 pb-2">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h5 className="font-label font-bold text-[#431076] text-sm">Vivre l&apos;Impossible</h5>
                        <p className="text-xs text-[#4b4451]">Pasteur Jean-Paul · 12 Mai 2024</p>
                      </div>
                      <div className="flex gap-3 text-[#4b4451]">
                        <button aria-label="Partager"><Download size={14} /></button>
                        <button aria-label="Télécharger"><FileText size={14} /></button>
                      </div>
                    </div>
                    <div className="h-1 bg-[#cdc3d2] rounded-full w-full mb-4 relative">
                      <div className="absolute top-0 left-0 h-full w-1/3 bg-[#755b00] rounded-full" />
                      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-[#755b00] rounded-full border-2 border-white shadow" />
                    </div>
                  <div className="flex items-center justify-center gap-6">
                    <button aria-label="-10s" className="text-[#4b4451] hover:text-[#431076] transition-colors"><RotateCcw size={20} /></button>
                    <button aria-label="Lire" className="w-14 h-14 bg-[#431076] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#5b2d8e] transition-colors">
                      <Play size={20} fill="white" />
                    </button>
                    <button aria-label="+30s" className="text-[#4b4451] hover:text-[#431076] transition-colors"><RotateCw size={20} /></button>
                  </div>
                    <div className="flex justify-between mt-3 text-[10px] font-mono text-[#7c7482]">
                      <span>12:45</span><span>38:20</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[#755b00] font-headline italic text-xl mb-1">Inspiration Hebdomadaire</h3>
                <h2 className="text-[#431076] font-headline text-4xl font-bold mb-5 leading-tight">Le Message Récent</h2>
                <p className="text-base text-[#4b4451] leading-relaxed mb-6 font-body">
                  Découvrez notre dernier enseignement sur la transformation intérieure et l&apos;audace de la foi. Nos messages sont conçus pour vous équiper dans votre marche quotidienne avec le Christ.
                </p>
                <div className="flex flex-col gap-3">
                  <Link href="/sermons" className="flex items-center gap-3 p-3 rounded-xl border border-[#cdc3d2] hover:bg-[#f9f1fa] transition-colors group">
                    <span className="text-[#431076]">📄</span>
                    <span className="font-label font-medium text-sm">Notes de sermon (PDF)</span>
                    <span className="ml-auto text-[#431076] opacity-0 group-hover:opacity-100 transition-opacity text-sm">→</span>
                  </Link>
                  <Link href="/sermons" className="flex items-center gap-3 p-3 rounded-xl border border-[#cdc3d2] hover:bg-[#f9f1fa] transition-colors group">
                    <span className="text-[#431076]">🎙</span>
                    <span className="font-label font-medium text-sm">S&apos;abonner sur Apple Podcasts</span>
                    <span className="ml-auto text-[#431076] opacity-0 group-hover:opacity-100 transition-opacity text-sm">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ── RASSEMBLEMENTS ───────────────────────────────────── */}
          <section className="py-16 px-8 bg-[#eee6ef]">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                <div>
                  <h3 className="text-[#755b00] font-headline italic text-xl mb-1">Moments de Partage</h3>
                  <h2 className="text-[#431076] font-headline text-4xl font-bold">Rassemblements &amp; Retraites</h2>
                </div>
                <Link href="/evenements" className="text-[#431076] font-label font-bold text-sm hover:underline whitespace-nowrap">
                  Voir tout le calendrier →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { src: EVENT_1, label: "Retraite Spéciale", title: "Sommet des Jeunes 2024", lieu: "Kribi, Cameroun", cta: "En savoir plus", offset: false },
                  { src: EVENT_2, label: "Soirée", title: "Nuit de Gloire", lieu: "Yaoundé, Centre", cta: "Réserver", offset: true },
                  { src: EVENT_3, label: "Hebdomadaire", title: "Petits Groupes de Maison", lieu: "Divers quartiers", cta: "Trouver un groupe", offset: false },
                ].map(({ src, label, title, lieu, cta, offset }) => (
                  <div key={title} className={`group relative aspect-4/5 rounded-2xl overflow-hidden shadow-xl${offset ? " md:mt-10" : ""}`}>
                    <Image src={src} alt={title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-[#431076]/90 via-[#431076]/20 to-transparent" />
                    <div className="absolute bottom-0 p-6 text-white">
                      <span className="bg-[#755b00] text-white inline-block px-3 py-1 rounded text-xs font-label font-bold uppercase mb-3 tracking-wider">{label}</span>
                      <h4 className="font-headline text-2xl font-bold mb-1">{title}</h4>
                      <p className="text-white/80 text-xs mb-4">📍 {lieu}</p>
                      <Link href="/evenements" className="bg-white text-[#431076] px-5 py-2 rounded-lg font-label font-bold text-xs inline-block hover:bg-[#efdbff] transition-colors">{cta}</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── NEWSLETTER ───────────────────────────────────────── */}
          <section className="py-14 px-8 bg-[#431076]">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-headline text-3xl font-bold text-white mb-3">Restez Connectés</h2>
              <p className="text-[#dbb8ff] text-base mb-8 font-body font-light">
                Recevez chaque semaine des encouragements et les actualités de nos communautés à travers le Cameroun.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <input type="email" placeholder="Votre adresse email" className="flex-1 px-5 py-3 rounded-lg bg-[#5b2d8e] text-white border-none placeholder:text-[#cda0ff] focus:outline-none focus:ring-2 focus:ring-[#fed255] text-sm font-body" />
                <button type="submit" className="bg-[#fed255] text-[#735a00] px-7 py-3 rounded-lg font-label font-bold text-sm hover:bg-[#ffe08e] transition-colors">
                  S&apos;abonner
                </button>
              </form>
              <p className="text-[#dbb8ff]/50 text-xs mt-4 font-body">Désabonnement à tout moment.</p>
            </div>
          </section>

        </main>
      <Footer />
    </>
  );
}
