export const products=[
{ref:"MAT-001",name:"Mortier de montage",category:"Maçonnerie",available:42,unit:"sacs",pack:"Palette de 48",price:8.9},
{ref:"MAT-002",name:"Bloc béton 20 cm",category:"Maçonnerie",available:180,unit:"unités",pack:"Palette de 60",price:2.4},
{ref:"FIX-032",name:"Collier isophonique Ø32",category:"Fixation",available:7,unit:"unités",pack:"Boîte de 10",price:1.75},
{ref:"RAC-020",name:"Raccord PER 20 × 2",category:"Plomberie",available:7,unit:"unités",pack:"Sachet de 5",price:3.2},
{ref:"ELE-014",name:"Gaine ICTA Ø20",category:"Électricité",available:95,unit:"mètres",pack:"Couronne de 100 m",price:0.62},
{ref:"PEI-001",name:"Peinture intérieure blanche",category:"Peinture",available:0,unit:"pots",pack:"Pot de 15 L",price:39.5}];
export const orders=[
{ref:"DIFF-2026-0048",site:"Résidence des Tilleuls",requester:"Thomas Martin",date:"15/12/2026",status:"À préparer",priority:"Urgente"},
{ref:"DIFF-2026-0047",site:"École Jean Moulin",requester:"Sophie Bernard",date:"15/12/2026",status:"Partiellement disponible",priority:"Normale"},
{ref:"DIFF-2026-0046",site:"Les Jardins du Parc",requester:"Lucas Petit",date:"14/12/2026",status:"Prête",priority:"Normale"},
{ref:"DIFF-2026-0045",site:"Résidence des Tilleuls",requester:"Thomas Martin",date:"14/12/2026",status:"À préparer",priority:"Urgente"}];
export const stock=[
{name:"Raccord PER 20 × 2",physical:7,reserved:0,available:7,threshold:12,unit:"u"},
{name:"Collier isophonique Ø32",physical:7,reserved:0,available:7,threshold:10,unit:"u"},
{name:"Mortier de montage",physical:42,reserved:8,available:34,threshold:20,unit:"sacs"},
{name:"Bloc béton 20 cm",physical:180,reserved:30,available:150,threshold:60,unit:"u"}];
export const users=[
{name:"Camille Durand",role:"Administrateur",status:"Actif",site:"Tous"},
{name:"Thomas Martin",role:"Chef de chantier",status:"Actif",site:"Résidence des Tilleuls"},
{name:"Sophie Bernard",role:"Conducteur",status:"Actif",site:"École Jean Moulin"},
{name:"Emma Leroy",role:"Comptable",status:"Actif",site:"Tous"}];
export const sites=["Résidence des Tilleuls","École Jean Moulin","Les Jardins du Parc","Bureaux Horizon"];
export const suppliers=[
{name:"Matériaux Atlantique",lead:"2–3 jours",contact:"Achats — exemple"},
{name:"Pro Bâtiment Distribution",lead:"3–5 jours",contact:"Achats — exemple"}];
