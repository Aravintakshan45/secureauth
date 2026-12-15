import { demoStats, demoOrders, demoProducts } from "@/lib/magorder-demo-data";

export default function DashboardPage() {
  const urgent = demoOrders.filter((o) => o.urgence === "Urgente").length;
  const low = demoProducts.filter((p) => p.disponible <= p.seuil).length;
  return (
    <div className="mo-page">
      <div className="mo-page-heading">
        <div><p className="mo-eyebrow">VUE D’ENSEMBLE</p><h1>Bonjour, bienvenue chez MagOrder</h1><p className="mo-subtitle">Suivez l’activité du magasin et les demandes chantiers.</p></div>
        <span className="mo-demo-pill">DONNÉES DE DÉMONSTRATION</span>
      </div>
      <section className="mo-stat-grid">
        <Stat label="Commandes à traiter" value={demoStats.toProcess} hint="Toutes demandes confondues" icon="↗" />
        <Stat label="Commandes urgentes" value={urgent} hint="À prioriser aujourd’hui" icon="!" />
        <Stat label="Références catalogue" value="3 300" hint="Catalogue cible" icon="▦" />
        <Stat label="Sous seuil d’alerte" value={low} hint="Réapprovisionnement à vérifier" icon="↓" />
      </section>
      <div className="mo-content-grid">
        <section className="mo-panel">
          <div className="mo-panel-head"><div><h2>Dernières commandes</h2><p>Activité récente des chantiers</p></div><a href="/orders">Voir tout →</a></div>
          <div className="mo-table-wrap"><table className="mo-table"><thead><tr><th>Référence</th><th>Chantier</th><th>Demandeur</th><th>Statut</th><th>Priorité</th></tr></thead><tbody>
            {demoOrders.slice(0,5).map(o=><tr key={o.numero}><td className="mo-strong">{o.numero}</td><td>{o.chantier}</td><td>{o.demandeur}</td><td><Status value={o.statut}/></td><td>{o.urgence}</td></tr>)}
          </tbody></table></div>
        </section>
        <section className="mo-panel">
          <div className="mo-panel-head"><div><h2>Alertes stock</h2><p>Articles à surveiller</p></div><a href="/stock">Voir le stock →</a></div>
          <div className="mo-alert-list">{demoProducts.filter(p=>p.disponible<=p.seuil).map(p=><div className="mo-alert-row" key={p.sku}><span className="mo-alert-icon">!</span><div className="mo-grow"><b>{p.designation}</b><small>{p.sku} · Seuil {p.seuil} {p.unite}</small></div><strong>{p.disponible} {p.unite}</strong></div>)}</div>
        </section>
      </div>
      <section className="mo-feature-strip"><div><span className="mo-feature-icon">⌂</span><b>Un magasin connecté aux chantiers</b><p>Commandes internes, préparation et mouvements de stock dans un espace unique.</p></div><div><span className="mo-feature-icon">✓</span><b>Traçabilité des opérations</b><p>Historique des demandes et suivi des quantités préparées et remises.</p></div><div><span className="mo-feature-icon">▤</span><b>Gestion des approvisionnements</b><p>Repérage des seuils et préparation des besoins fournisseurs.</p></div></section>
    </div>
  );
}
function Stat({label,value,hint,icon}:{label:string;value:string|number;hint:string;icon:string}) { return <div className="mo-stat"><span className="mo-stat-icon">{icon}</span><p>{label}</p><strong>{value}</strong><small>{hint}</small></div>; }
function Status({value}:{value:string}) { const cls=value==="Prête"?"success":value==="À préparer"?"info":value==="Partiellement disponible"?"warning":"neutral"; return <span className={"mo-status "+cls}>{value}</span>; }
