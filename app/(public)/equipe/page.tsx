import Image from "next/image";
export default function EquipePage() {
  const members = [
    { name: "Jean-Marc Eboa", role: "Pasteur Principal National" },
    { name: "Sarah Mbarga", role: "Formation & Discipulat" },
    { name: "David Tagne", role: "Impact Social & Réseau" },
    { name: "Marie Nkomo", role: "Louange & Adoration" },
    { name: "Paul Biya Jr.", role: "Jeunesse Vineyard" },
    { name: "Esther Fouda", role: "Cellules de Maison" },
  ];
  return (
    <div className="py-14 px-6 max-w-7xl mx-auto">
      <h1 className="font-headline text-4xl font-bold text-[#431076] mb-3">Notre Équipe</h1>
      <p className="text-[#4b4451] mb-10 font-light">Une direction humble et passionnée, dédiée à servir la vision de Vineyard au Cameroun.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map(({ name, role }) => (
          <div key={name} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="aspect-square relative bg-[#eee6ef]">
              <Image src="/images/placeholder-sermon.svg" alt={name} fill sizes="33vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="p-5 text-center border-t-4 border-[#fed255]">
              <h4 className="text-lg font-headline font-bold text-[#1e1a21] mb-1">{name}</h4>
              <p className="text-[#431076] font-label font-medium uppercase tracking-wider text-xs">{role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
