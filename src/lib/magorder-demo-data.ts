export const demoStats={toProcess:12};
export const demoOrders=[
 {numero:"DIFF-2026-0048",chantier:"Résidence des Tilleuls",demandeur:"Thomas Martin",date:"15/12/2026",besoin:"16/12/2026",statut:"À préparer",urgence:"Urgente"},
 {numero:"DIFF-2026-0047",chantier:"École Jean Moulin",demandeur:"Sophie Bernard",date:"15/12/2026",besoin:"18/12/2026",statut:"Partiellement disponible",urgence:"Normale"},
 {numero:"DIFF-2026-0046",chantier:"Les Jardins du Parc",demandeur:"Lucas Petit",date:"14/12/2026",besoin:"17/12/2026",statut:"Prête",urgence:"Normale"},
 {numero:"DIFF-2026-0045",chantier:"Résidence des Tilleuls",demandeur:"Thomas Martin",date:"14/12/2026",besoin:"16/12/2026",statut:"À préparer",urgence:"Urgente"},
 {numero:"DIFF-2026-0044",chantier:"Bureaux Horizon",demandeur:"Emma Leroy",date:"13/12/2026",besoin:"19/12/2026",statut:"Nouvelle",urgence:"Normale"},
 {numero:"DIFF-2026-0043",chantier:"École Jean Moulin",demandeur:"Sophie Bernard",date:"12/12/2026",besoin:"16/12/2026",statut:"Prête",urgence:"Normale"},
];
export const demoProducts=[
 {sku:"PVC-100-001",designation:"Tube PVC évacuation Ø100",description:"Tube longueur 4 m",categorie:"Évacuation",emplacement:"A1 · R02 · B04",physique:42,reserve:12,disponible:30,seuil:15,unite:"u",conditionnement:5},
 {sku:"CU-014-015",designation:"Tube cuivre Ø14",description:"Cuivre écroui — barre 5 m",categorie:"Cuivre",emplacement:"A2 · R01 · B02",physique:18,reserve:4,disponible:14,seuil:10,unite:"u",conditionnement:1},
 {sku:"RAC-PEX-020",designation:"Raccord PER 20 × 2",description:"Raccord à sertir",categorie:"Raccordement",emplacement:"B1 · R03 · B08",physique:9,reserve:2,disponible:7,seuil:12,unite:"u",conditionnement:10},
 {sku:"VAN-020-FF",designation:"Vanne laiton 20/27 FF",description:"Vanne quart de tour",categorie:"Robinetterie",emplacement:"C1 · R02 · B01",physique:26,reserve:6,disponible:20,seuil:8,unite:"u",conditionnement:1},
 {sku:"FIX-COL-032",designation:"Collier isophonique Ø32",description:"Avec insert caoutchouc",categorie:"Fixation",emplacement:"D1 · R04 · B11",physique:8,reserve:1,disponible:7,seuil:10,unite:"u",conditionnement:10},
 {sku:"EPI-GANT-09",designation:"Gants de protection taille 9",description:"Équipement de protection",categorie:"EPI",emplacement:"E1 · R01 · B03",physique:34,reserve:8,disponible:26,seuil:10,unite:"paire",conditionnement:1},
];
export const demoMovements=[
 {date:"15/12/2026 09:42",article:"Tube PVC Ø100",type:"Réservation",quantite:-5,user:"Magasin",motif:"DIFF-2026-0048"},
 {date:"15/12/2026 08:15",article:"Gants taille 9",type:"Réception",quantite:20,user:"Magasin",motif:"Réassort"},
 {date:"14/12/2026 16:20",article:"Vanne laiton 20/27",type:"Sortie",quantite:-4,user:"Magasin",motif:"DIFF-2026-0046"},
];
export const demoSites=[
 {code:"CH-2026-014",nom:"Résidence des Tilleuls",adresse:"Rouen · 24 logements",conducteur:"M. Lefèvre",chefs:2,statut:"Actif"},
 {code:"CH-2026-009",nom:"École Jean Moulin",adresse:"Sotteville-lès-Rouen · Rénovation",conducteur:"Mme Moreau",chefs:1,statut:"Actif"},
 {code:"CH-2026-006",nom:"Les Jardins du Parc",adresse:"Bois-Guillaume · Résidentiel",conducteur:"M. Lefèvre",chefs:2,statut:"Actif"},
 {code:"CH-2025-021",nom:"Bureaux Horizon",adresse:"Rouen · Bâtiment tertiaire",conducteur:"M. Durand",chefs:1,statut:"Archivé"},
];
export const demoUsers=[
 {identifiant:"t.martin",nom:"Thomas Martin",role:"CHEF_CHANTIER",chantier:"Résidence des Tilleuls",statut:"Actif",permissions:"Catalogue · Commandes · Suivi"},
 {identifiant:"s.bernard",nom:"Sophie Bernard",role:"CHEF_CHANTIER",chantier:"École Jean Moulin",statut:"Actif",permissions:"Catalogue · Commandes · Suivi"},
 {identifiant:"m.lefevre",nom:"Marc Lefèvre",role:"CONDUCTEUR",chantier:"—",statut:"Actif",permissions:"Catalogue · Commandes · Suivi · Statistiques"},
 {identifiant:"magasin",nom:"Équipe magasin",role:"ADMIN",chantier:"—",statut:"Actif",permissions:"Toutes les permissions"},
];
export const demoRestocking=[
 {fournisseur:"Aqua Distribution",sku:"RAC-PEX-020",article:"Raccord PER 20 × 2",besoin:"20 unités",lot:"10 unités",statut:"Brouillon"},
 {fournisseur:"Comptoir du Cuivre",sku:"CU-014-015",article:"Tube cuivre Ø14",besoin:"10 unités",lot:"1 unité",statut:"À valider"},
 {fournisseur:"FixPro",sku:"FIX-COL-032",article:"Collier isophonique Ø32",besoin:"20 unités",lot:"10 unités",statut:"Brouillon"},
];
export const demoDocuments=[
 {titre:"Plan de plomberie — niveau 1",categorie:"Plan chantier",chantier:"Résidence des Tilleuls",version:"2.1",date:"12/12/2026"},
 {titre:"Notice technique chaufferie",categorie:"Notice équipement",chantier:"École Jean Moulin",version:"1.0",date:"08/12/2026"},
 {titre:"Carnet QR maintenance",categorie:"QRcodeChantier",chantier:"Les Jardins du Parc",version:"3.0",date:"01/12/2026"},
];
