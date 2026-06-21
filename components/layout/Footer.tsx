import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <p className="text-sm leading-relaxed max-w-xs">
              Plateforme Numérique de Valorisation des Compétences, Certification et Insertion Professionnelle. Formations adaptées, badges certifiés et passeport digital partageable.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["🏛️ ANEM", "🚀 Min. Startups", "🔬 CERIST", "🎓 Incubateurs"].map((p) => (
                <span key={p} className="text-xs bg-gray-800 px-2 py-1 rounded">{p}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Plateforme</h4>
            <ul className="space-y-2 text-sm">
              {[["Formations", "/formations"], ["Chercheur d'emploi", "/chercheur-emploi"], ["Entreprise", "/entreprise"], ["Tarifs", "/#pricing"]].map(([l, h]) => (
                <li key={l}><Link href={h} className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Compte</h4>
            <ul className="space-y-2 text-sm">
              {[["Connexion", "/auth/login"], ["Inscription", "/auth/register"], ["Tableau de bord", "/dashboard"], ["Mon passeport", "/dashboard/passeport"]].map(([l, h]) => (
                <li key={l}><Link href={h} className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2025 KAFAATI.DZ — Tous droits réservés · Cabinet CMSN</p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#047857] rounded-full"></span>
            Référentiel Qualité · Algeria
          </p>
        </div>
      </div>
    </footer>
  );
}
