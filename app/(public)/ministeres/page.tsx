import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Ministères",
  description: "Découvrez les ministères de Vineyard Cameroun et trouvez votre place.",
};

const MINISTRIES = [
  { title: "Louange & Adoration", desc: "Conduire la communauté dans une rencontre authentique avec Dieu à travers la musique et le chant.", icon: "🎵", img: "/images/placeholder-event-1.svg" },
  { title: "Jeunesse Vineyard", desc: "Équiper la prochaine génération pour vivre une foi courageuse et impactante dans leur quotidien.", icon: "⚡", img: "/images/placeholder-event-2.svg" },
  { title: "Impact Social", desc: "Répondre aux besoins de notre communauté par des actions concrètes d'amour et de service.", icon: "♥", img: "/images/placeholder-event-3.svg" },
  { title: "Cellules de Maison", desc: "Des petits groupes pour grandir ensemble dans la foi, la prière et la fraternité authentique.", icon: "🏠", img: "/images/placeholder-hero.svg" },
  { title: "Formation & Discipulat", desc: "Des programmes d'enseignement pour approfondir votre connaissance de la Parole de Dieu.", icon: "📖", img: "/images/placeholder-sermon.svg" },
  { title: "Prière & Intercession", desc: "Un ministère dédié à la prière continue pour notre nation, nos familles et notre communauté.", icon: "🙏", img: "/images/placeholder-event-1.svg" },
];

export default function MinistreresPage() {
  return (
    <>
      {/* Hero */}
      <header className="py-14 px-6 bg-[#fff7ff]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#755b00] font-label font-semibold tracking-widest uppercase text-xs mb-3 block">Servir ensemble</span>
          <h1 className="font-headline font-extrabold text-5xl md:text-6xl text-[#431076] leading-tight mb-5">
            Nos <span className="italic text-[#755b00]">Ministères</span>
          </h1>
          <p className="text-[#4b4451] text-lg font-light max-w-2xl leading-relaxed">
            Chaque ministère est une invitation à découvrir vos dons et à les mettre au service de Dieu et de la communauté.
          </p>
        </div>
      </header>

      {/* Grille */}
      <section className="py-14 px-6 bg-[#f9f1fa]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MINISTRIES.map(({ title, desc, icon, img }) => (
            <article key={title} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative h-44 overflow-hidden">
                <Image src={img} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-4 text-2xl">{icon}</span>
              </div>
              <div className="p-6">
                <h3 className="font-headline font-bold text-xl text-[#431076] mb-2">{title}</h3>
                <p className="text-[#4b4451] text-sm leading-relaxed mb-4">{desc}</p>
                <Link href="#" className="inline-flex items-center gap-1 text-[#431076] font-label font-bold text-sm hover:gap-2 transition-all">S&apos;impliquer →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-6 bg-[#431076]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold text-white mb-4">Prêt à Servir ?</h2>
          <p className="text-[#dbb8ff] mb-8 font-body font-light">Chaque talent est un don de Dieu. Rejoignez un ministère et découvrez la joie de servir votre communauté.</p>
          <Link href="/inscription" className="bg-[#fed255] text-[#735a00] px-8 py-3 rounded-lg font-label font-bold hover:bg-[#ffe08e] transition-colors inline-block">Je veux m&apos;impliquer</Link>
        </div>
      </section>
    </>
  );
}
