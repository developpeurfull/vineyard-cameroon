import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez l'histoire, la mission et les valeurs de Vineyard Cameroun.",
};

const PILLARS = [
  { icon: "✦", title: "Adoration", desc: "Une connexion intime et profonde avec le Créateur à travers une louange authentique et sans artifice.", bg: "bg-[#5b2d8e] text-white", iconColor: "text-[#fed255]" },
  { icon: "📖", title: "Formation", desc: "Équiper chaque membre pour qu'il découvre et exerce ses dons avec sagesse et excellence.", bg: "bg-[#fed255] text-[#735a00]", iconColor: "text-[#735a00]" },
  { icon: "♥", title: "Impact", desc: "Influencer positivement notre société par des actions concrètes et bienveillantes.", bg: "bg-[#eee6ef] text-[#1e1a21]", iconColor: "text-[#431076]" },
  { icon: "🌍", title: "Réseau", desc: "Tisser des liens fraternels solides au-delà des murs de nos églises locales.", bg: "bg-[#431076] text-white", iconColor: "text-[#fed255]" },
];

const TEAM = [
  { name: "Jean-Marc Eboa", role: "Pasteur Principal", border: "border-[#fed255]" },
  { name: "Sarah Mbarga", role: "Formation & Discipulat", border: "border-[#431076]" },
  { name: "David Tagne", role: "Impact Social & Réseau", border: "border-[#755b00]" },
];

export default function AboutPage() {
  return (
    <>
      <header className="relative pt-16 pb-14 px-6 overflow-hidden bg-[#fff7ff]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="text-[#755b00] font-label font-semibold tracking-widest uppercase text-xs mb-4 block">Notre Essence</span>
            <h1 className="text-5xl md:text-6xl font-extrabold font-headline text-[#1e1a21] leading-tight mb-8">
              Une Communauté de <span className="italic text-[#431076]">Lumière</span> au Cameroun.
            </h1>
            <div className="relative pl-6 border-l-4 border-[#fed255] py-2">
              <p className="text-xl font-headline italic text-[#4b4451] leading-relaxed">
                &ldquo;Aime le Seigneur ton Dieu de tout ton cœur, de toute ton âme et de toute ta pensée.&rdquo;
              </p>
              <cite className="block mt-3 text-[#4b4451] font-label font-medium text-sm not-italic">— Matthieu 22:37</cite>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="aspect-4/5 rounded-2xl overflow-hidden shadow-2xl relative z-20 translate-x-4 translate-y-4">
              <Image src="/images/placeholder-hero.svg" alt="Communauté Vineyard" fill sizes="50vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 border-4 border-[#fed255] rounded-2xl -translate-x-4 -translate-y-4 z-10" />
          </div>
        </div>
      </header>

      <section className="bg-[#f9f1fa] py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-2 rounded-xl shadow-lg -rotate-2">
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image src="/images/placeholder-event-1.svg" alt="Les débuts" fill sizes="25vw" className="object-cover" />
              </div>
            </div>
            <div className="bg-white p-2 rounded-xl shadow-lg rotate-3 translate-y-8">
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image src="/images/placeholder-event-2.svg" alt="Expansion" fill sizes="25vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-headline font-bold text-[#431076] mb-6">Notre Héritage</h2>
            <div className="space-y-5 text-[#4b4451] leading-relaxed text-base">
              <p>Né en <span className="text-[#755b00] font-bold">1982 aux USA</span> d&apos;un désir profond de vivre une foi authentique et accessible, le mouvement Vineyard a traversé les frontières pour planter ses racines au cœur de l&apos;Afrique.</p>
              <p>L&apos;expansion au <span className="italic font-headline">Cameroun</span> n&apos;est pas seulement une extension géographique, c&apos;est l&apos;histoire d&apos;une rencontre entre une liturgie moderne et la richesse spirituelle de notre terre.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#fff7ff]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-headline font-bold text-[#1e1a21] mb-3">Les 4 Piliers de Vineyard</h2>
            <div className="w-20 h-1 bg-[#755b00] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PILLARS.map(({ icon, title, desc, bg, iconColor }) => (
              <div key={title} className={`${bg} p-8 rounded-2xl flex flex-col justify-between shadow-lg min-h-[200px]`}>
                <span className={`text-3xl ${iconColor} mb-4 block`}>{icon}</span>
                <div>
                  <h3 className="text-2xl font-headline font-bold mb-3">{title}</h3>
                  <p className="opacity-80 leading-relaxed text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#f9f1fa]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div>
              <h2 className="text-4xl font-headline font-bold text-[#1e1a21] mb-3">L&apos;Équipe Pastorale</h2>
              <p className="text-[#4b4451] text-base">Une direction humble et passionnée, dédiée à servir la vision de Vineyard au Cameroun.</p>
            </div>
            <Link href="/equipe" className="text-[#431076] font-label font-bold hover:underline whitespace-nowrap text-sm">Voir toute l&apos;équipe →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map(({ name, role, border }) => (
              <div key={name} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300">
                <div className="aspect-square relative overflow-hidden bg-[#eee6ef]">
                  <Image src="/images/placeholder-sermon.svg" alt={name} fill sizes="33vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className={`p-5 text-center border-t-4 ${border}`}>
                  <h4 className="text-lg font-headline font-bold text-[#1e1a21] mb-1">{name}</h4>
                  <p className="text-[#431076] font-label font-medium uppercase tracking-wider text-xs">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#431076] text-center">
        <h2 className="font-headline text-3xl font-bold text-white mb-4">Rejoignez la Communauté</h2>
        <p className="text-[#dbb8ff] mb-8 font-body font-light max-w-xl mx-auto">Faites partie d&apos;une famille qui croit en l&apos;amour radical et l&apos;impact transformateur de l&apos;Évangile au Cameroun.</p>
        <Link href="/inscription" className="bg-[#fed255] text-[#735a00] px-8 py-3 rounded-lg font-label font-bold hover:bg-[#ffe08e] transition-colors inline-block">Nous Rejoindre</Link>
      </section>
    </>
  );
}
