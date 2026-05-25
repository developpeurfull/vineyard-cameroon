import Link from "next/link";
import { Mail, MapPin, Clock, ArrowRight } from "lucide-react";

// Icônes sociales — SVG inline car lucide-react ne les inclut pas
const IconFacebook = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IconYoutube = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
  </svg>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-10 py-12 max-w-7xl mx-auto text-sm">

        {/* Brand */}
        <div className="space-y-4">
          <div className="font-headline italic font-semibold text-[#755b00] text-xl">
            Vineyard Cameroun
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Une communauté passionnée par la présence de Dieu et l&apos;amour du prochain.
          </p>
          <div className="space-y-2 text-xs text-slate-500">
            <div className="flex items-start gap-2">
              <MapPin size={13} className="text-[#755b00] mt-0.5 shrink-0" />
              <span>B.P. 1234, Rue de la Paix, Douala, Cameroun</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={13} className="text-[#755b00] shrink-0" />
              <span>contact@vineyardcameroun.org</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-[#755b00] shrink-0" />
              <span>Dimanches 09h00 &amp; 11h30</span>
            </div>
          </div>
          {/* Réseaux sociaux */}
          <div className="flex gap-3 pt-1">
            {[
              { label: "Facebook", Icon: IconFacebook },
              { label: "YouTube", Icon: IconYoutube },
              { label: "Instagram", Icon: IconInstagram },
            ].map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-8 h-8 rounded-full bg-[#f4ebf5] flex items-center justify-center text-[#431076] hover:bg-[#431076] hover:text-white transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Explorer */}
        <div className="space-y-3">
          <h4 className="font-label font-bold text-slate-900 uppercase tracking-widest text-xs">Explorer</h4>
          <ul className="space-y-2 text-slate-500 text-xs">
            {[
              ["À propos", "/a-propos"],
              ["Ministères", "/ministeres"],
              ["Sermons", "/sermons"],
              ["Blog", "/actualites"],
              ["Trouver une Église", "/eglises"],
              ["Événements", "/evenements"],
            ].map(([l, h]) => (
              <li key={l}>
                <Link href={h} className="hover:text-[#431076] transition-colors flex items-center gap-1 group">
                  <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#755b00]" />
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-3">
          <h4 className="font-label font-bold text-slate-900 uppercase tracking-widest text-xs">Support</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/dons" className="underline text-[#755b00] font-bold hover:text-[#431076] transition-colors">
                Faire un don
              </Link>
            </li>
            <li><Link href="/contact" className="text-slate-500 hover:text-[#431076] transition-colors">Contact</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-[#431076] transition-colors">Confidentialité</Link></li>
            <li><Link href="#" className="text-slate-500 hover:text-[#431076] transition-colors">Conditions</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-3">
          <h4 className="font-label font-bold text-slate-900 uppercase tracking-widest text-xs">Newsletter</h4>
          <p className="text-slate-500 text-xs leading-relaxed">
            Recevez nos nouvelles spirituelles et actualités chaque semaine.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Votre email"
              className="bg-white border border-slate-200 rounded-l-lg text-xs w-full px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#431076]"
            />
            <button className="bg-[#431076] text-white px-3 rounded-r-lg hover:bg-[#5b2d8e] transition-colors flex items-center justify-center">
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-10 py-5 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-2 text-slate-400 text-xs font-body">
        <p>© 2026 Vineyard Cameroun. Tous droits réservés.</p>
        <div className="flex gap-4">
          <span className="hover:text-[#755b00] cursor-pointer transition-colors">Français</span>
          <span className="hover:text-[#755b00] cursor-pointer transition-colors">English</span>
        </div>
      </div>
    </footer>
  );
}
