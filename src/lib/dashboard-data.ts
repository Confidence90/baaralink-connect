export const revenueSeries = [
  { month: "Jan", revenue: 280000, missions: 4 },
  { month: "Fév", revenue: 340000, missions: 5 },
  { month: "Mar", revenue: 420000, missions: 7 },
  { month: "Avr", revenue: 510000, missions: 8 },
  { month: "Mai", revenue: 480000, missions: 7 },
  { month: "Juin", revenue: 625000, missions: 11 },
  { month: "Juil", revenue: 720000, missions: 13 },
];

export const missionsByCategory = [
  { name: "Couture", value: 12 },
  { name: "Retouches", value: 8 },
  { name: "Conseil", value: 5 },
  { name: "Formation", value: 3 },
];

export const providerMissions = [
  { id: "m1", client: "Awa Diallo", title: "Robe traditionnelle bazin", status: "En cours", due: "22 mai", price: "85 000 FCFA" },
  { id: "m2", client: "Hôtel Salam", title: "Uniformes équipe accueil (8)", status: "À livrer", due: "25 mai", price: "240 000 FCFA" },
  { id: "m3", client: "Mariam Sidibé", title: "Retouches costume mariage", status: "Devis envoyé", due: "—", price: "35 000 FCFA" },
  { id: "m4", client: "ONG Sahel Avenir", title: "Lot 30 tenues formation", status: "Confirmée", due: "10 juin", price: "650 000 FCFA" },
  { id: "m5", client: "Boutique Faso Style", title: "Collection capsule été", status: "Terminée", due: "12 mai", price: "1 200 000 FCFA" },
];

export const recentReviews = [
  { id: "r1", author: "Awa D.", rating: 5, text: "Travail impeccable, livré avant la date. Je recommande vivement.", date: "il y a 2 j" },
  { id: "r2", author: "Hôtel Salam", rating: 5, text: "Très professionnelle, finitions parfaites.", date: "il y a 5 j" },
  { id: "r3", author: "Bakary K.", rating: 4, text: "Bon rapport qualité-prix, délais respectés.", date: "il y a 1 sem" },
];

export const walletTx = [
  { id: "t1", label: "Paiement Hôtel Salam", method: "Orange Money", amount: 240000, type: "in", date: "18 mai" },
  { id: "t2", label: "Retrait Wave", method: "Wave", amount: -150000, type: "out", date: "16 mai" },
  { id: "t3", label: "Paiement Awa Diallo", method: "Orange Money", amount: 85000, type: "in", date: "15 mai" },
  { id: "t4", label: "Commission BaaraLink", method: "Plateforme", amount: -12500, type: "out", date: "15 mai" },
  { id: "t5", label: "Paiement Faso Style", method: "Wave", amount: 1200000, type: "in", date: "12 mai" },
];

export const employerJobs = [
  { id: "ej1", title: "Développeur Mobile React Native", applicants: 47, views: 1284, status: "Active", posted: "Il y a 3 j" },
  { id: "ej2", title: "Comptable senior", applicants: 23, views: 612, status: "Active", posted: "Il y a 5 j" },
  { id: "ej3", title: "Chargé clientèle terrain (5)", applicants: 89, views: 2341, status: "Active", posted: "Il y a 1 sem" },
  { id: "ej4", title: "Stage marketing digital", applicants: 156, views: 3120, status: "Pause", posted: "Il y a 2 sem" },
];

export const candidates = [
  { id: "c1", name: "Fatoumata Coulibaly", role: "Développeuse Web", match: 96, city: "Bamako", initials: "FC" },
  { id: "c2", name: "Boubacar Maïga", role: "Dev Mobile", match: 92, city: "Bamako", initials: "BM" },
  { id: "c3", name: "Aminata Sangaré", role: "Full-stack JS", match: 88, city: "Ségou", initials: "AS" },
  { id: "c4", name: "Adama Traoré", role: "React Native", match: 84, city: "Sikasso", initials: "AT" },
];

export const hiringFunnel = [
  { stage: "Vues", value: 6357 },
  { stage: "Candidatures", value: 315 },
  { stage: "Présélection", value: 84 },
  { stage: "Entretiens", value: 22 },
  { stage: "Embauches", value: 6 },
];

export const ngoCohorts = [
  { id: "ng1", name: "Cohorte Bamako 2025-A", beneficiaries: 240, inserted: 168, region: "District Bamako", progress: 70 },
  { id: "ng2", name: "Jeunes filles Mopti", beneficiaries: 180, inserted: 96, region: "Mopti", progress: 53 },
  { id: "ng3", name: "Artisans Ségou", beneficiaries: 320, inserted: 245, region: "Ségou", progress: 76 },
  { id: "ng4", name: "Numérique Sikasso", beneficiaries: 150, inserted: 88, region: "Sikasso", progress: 58 },
];

export const impactSeries = [
  { month: "Jan", formed: 120, inserted: 64 },
  { month: "Fév", formed: 180, inserted: 102 },
  { month: "Mar", formed: 240, inserted: 148 },
  { month: "Avr", formed: 310, inserted: 198 },
  { month: "Mai", formed: 380, inserted: 257 },
  { month: "Juin", formed: 445, inserted: 312 },
];

export const conversations = [
  { id: "cv1", name: "Awa Diallo", avatar: "AD", color: "bg-rose-500/15 text-rose-700", last: "Merci, je valide le devis ce soir.", time: "14:32", unread: 2, online: true },
  { id: "cv2", name: "Orange Mali — RH", avatar: "OM", color: "bg-orange-500/15 text-primary", last: "Pouvez-vous venir mercredi 10h ?", time: "13:10", unread: 0, online: true },
  { id: "cv3", name: "ONG Sahel Avenir", avatar: "SA", color: "bg-green-500/15 text-green-700", last: "Nous lançons une nouvelle cohorte.", time: "Hier", unread: 1, online: false },
  { id: "cv4", name: "Moussa Diarra", avatar: "MD", color: "bg-blue-500/15 text-blue-700", last: "Chantier terminé, photos envoyées.", time: "Hier", unread: 0, online: false },
  { id: "cv5", name: "Hôtel Salam", avatar: "HS", color: "bg-amber-500/15 text-amber-700", last: "Bon de commande signé.", time: "Lun", unread: 0, online: false },
  { id: "cv6", name: "Mariam Sidibé", avatar: "MS", color: "bg-purple-500/15 text-purple-700", last: "Merci pour la facture !", time: "Dim", unread: 0, online: true },
];

export const messages = [
  { id: "ms1", from: "them", text: "Bonjour Aïssata, j'ai vu votre profil sur BaaraLink.", time: "13:55" },
  { id: "ms2", from: "them", text: "Pourriez-vous me faire un devis pour une robe bazin traditionnelle ?", time: "13:55" },
  { id: "ms3", from: "me", text: "Bonjour Awa 👋 Avec plaisir ! Vous avez une référence visuelle ?", time: "14:02" },
  { id: "ms4", from: "them", text: "Oui je vous envoie ça.", time: "14:03" },
  { id: "ms5", from: "them", text: "📎 robe-reference.jpg", time: "14:03" },
  { id: "ms6", from: "me", text: "Parfait. Pour ce modèle en bazin riche, je vous propose 85 000 FCFA, délai 10 jours.", time: "14:20" },
  { id: "ms7", from: "them", text: "Merci, je valide le devis ce soir.", time: "14:32" },
];

export const talentsByCategory = [
  { name: "BTP", count: 142 },
  { name: "Textile", count: 98 },
  { name: "Ménage", count: 213 },
  { name: "Électro.", count: 67 },
  { name: "IT", count: 44 },
  { name: "Transport", count: 88 },
];
