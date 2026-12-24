/* Horecrew - logique de la maquette (données fictives, rien n'est enregistré) */
const BRAND = "Horecrew";
const WA_NUMBER = "32470123456"; // démo

/* ---------- i18n ---------- */
const I18N = {
  fr:{nav_app:"App mobile",app_t:"Les offres dans votre poche",app_p:"Installez l'app Horecrew : les nouveaux emplois et les extras du soir, en un coup d'œil.",app_cta:"Ouvrir l'app",nav_jobs:"Offres",nav_post:"Publier",nav_mine:"Mes annonces",nav_pricing:"Tarifs",cta_post:"Publier une offre",
    slogan:"Le job Horeca, en 30 secondes.",hero_a:"Le job Horeca,",hero_b:"en 30 secondes.",
    hero_sub:"Cuisine, salle, bar, hôtel. Des offres vérifiées partout en Belgique. Postulez sans compte, depuis votre téléphone.",
    active:"offres actives",search_ph:"Métier : cuisinier, serveur…",all_be:"Toute la Belgique",search:"Rechercher",
    urgent_only:"Urgent · ce soir / ce week-end",x72:"Extra 72 h",statut:"Ton statut",commune:"Commune / code postal",contract:"Contrat",schedule:"Horaire",any:"Tous",reset:"Réinitialiser les filtres",
    results:"offres",result:"offre",latest:"Dernières offres",no_result:"Aucune offre ne correspond. Élargissez la zone ou retirez un filtre.",
    apply30:"Postuler en 30 s",apply_wa:"Postuler via WhatsApp",back:"Retour aux offres",
    emp_t:"Vous cherchez du personnel ?",emp_p:"Votre annonce en ligne en 3 minutes, vue par des milliers de pros de l'Horeca.",
    f_legal:"Mentions légales",f_gdpr:"Vie privée (RGPD)",f_contact:"Contact",
    send:"Envoyer ma candidature",firstname:"Prénom",phone:"Téléphone",email:"Email (facultatif)",exp:"Expérience dans ce métier",
    avail:"Disponible",langs:"Langues parlées",cv:"CV (facultatif)",next:"Continuer",prev:"Retour",pay:"Payer",
    step1:"Poste & contrat",step2:"Établissement",step3:"Formule & paiement",preview:"Aperçu en direct",
    my_title:"Mes annonces",candidates:"candidatures",call:"Appeler",whatsapp:"WhatsApp",ask_itw:"Activer la Shortlist",
    pricing_t:"Des prix simples. Sans engagement.",faq:"Questions fréquentes",choose:"Choisir"},
  nl:{nav_app:"Mobiele app",app_t:"De vacatures op zak",app_p:"Installeer de Horecrew-app: nieuwe jobs en extra's van vanavond, in één oogopslag.",app_cta:"App openen",nav_jobs:"Vacatures",nav_post:"Plaatsen",nav_mine:"Mijn advertenties",nav_pricing:"Tarieven",cta_post:"Vacature plaatsen",
    slogan:"De horecajob, in 30 seconden.",hero_a:"De horecajob,",hero_b:"in 30 seconden.",
    hero_sub:"Keuken, zaal, bar, hotel. Gecontroleerde vacatures in heel België. Solliciteer zonder account, vanaf je gsm.",
    active:"actieve vacatures",search_ph:"Beroep: kok, kelner…",all_be:"Heel België",search:"Zoeken",
    urgent_only:"Dringend · vanavond / dit weekend",x72:"Extra 72 u",statut:"Jouw statuut",commune:"Gemeente / postcode",contract:"Contract",schedule:"Uurrooster",any:"Alle",reset:"Filters wissen",
    results:"vacatures",result:"vacature",latest:"Nieuwste vacatures",no_result:"Geen vacatures gevonden. Vergroot de zone of verwijder een filter.",
    apply30:"Solliciteer in 30 s",apply_wa:"Solliciteer via WhatsApp",back:"Terug naar vacatures",
    emp_t:"Op zoek naar personeel?",emp_p:"Je vacature online in 3 minuten, gezien door duizenden horecaprofessionals.",
    f_legal:"Juridische info",f_gdpr:"Privacy (GDPR)",f_contact:"Contact",
    send:"Sollicitatie versturen",firstname:"Voornaam",phone:"Telefoon",email:"E-mail (optioneel)",exp:"Ervaring in dit beroep",
    avail:"Beschikbaar",langs:"Talen",cv:"CV (optioneel)",next:"Verder",prev:"Terug",pay:"Betalen",
    step1:"Functie & contract",step2:"Zaak",step3:"Formule & betaling",preview:"Live voorbeeld",
    my_title:"Mijn advertenties",candidates:"sollicitaties",call:"Bellen",whatsapp:"WhatsApp",ask_itw:"Shortlist activeren",
    pricing_t:"Eenvoudige prijzen. Zonder verbintenis.",faq:"Veelgestelde vragen",choose:"Kiezen"}
};
let LANG = "fr";
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.fr[k] || k;

/* ---------- Data ---------- */
const PROV = {"Bruxelles":"Bruxelles-Capitale","Liège":"Liège","Namur":"Namur","Charleroi":"Hainaut","Mons":"Hainaut","Gand":"Flandre-Orientale",
  "Anvers":"Anvers","Knokke":"Flandre-Occidentale","Ostende":"Flandre-Occidentale","Bruges":"Flandre-Occidentale","Louvain-la-Neuve":"Brabant wallon",
  "Wavre":"Brabant wallon","Durbuy":"Luxembourg","Arlon":"Luxembourg","Louvain":"Brabant flamand","Hasselt":"Limbourg"};
const PROVINCES = ["Bruxelles-Capitale","Anvers","Brabant flamand","Brabant wallon","Flandre-Occidentale","Flandre-Orientale","Hainaut","Liège","Limbourg","Luxembourg","Namur"];
const CATS = {cuisine:"Cuisine",salle:"Salle",bar:"Bar",plonge:"Plonge",hotel:"Hôtel/Réception",management:"Management"};
const CONTRACTS = ["CDI","CDD","Flexi-job","Étudiant","Extra"];
const SCHEDULES = {coupe:"Coupé",continu:"Continu",soir:"Soir",weekend:"Week-end"};
const H = 3600e3, NOW = Date.now();

const jobs = [
 {id:1,title:"Chef de partie",cat:"cuisine",company:"Brasserie Le Tram 92",city:"Bruxelles",contract:"CDI",schedule:"coupe",pay:"2 650 – 2 950 €",unit:"brut / mois",at:NOW-5*H,urgent:"soir",tips:true,mine:true,
  desc:"Brasserie de 90 couverts à Ixelles, cuisine belge de saison. Nous renforçons la brigade dès cette semaine.",tasks:["Tenir le poste chaud (garnitures, sauces)","Mise en place et respect HACCP","Épauler le sous-chef pendant le coup de feu"],profile:["2 ans d'expérience en brasserie","Français ou néerlandais","Disponible 5 jours sur 7, 2 dimanches par mois"]},
 {id:2,title:"Serveur·euse extra",cat:"salle",company:"Zoute Beach Club",city:"Knokke",contract:"Extra",schedule:"weekend",pay:"16,50 €",unit:"brut / heure",at:NOW-9*H,urgent:"weekend",tips:true,housing:true,extra72:true,
  desc:"Terrasse sur la plage, 140 places. Renfort pour samedi et dimanche, avec possibilité de prolonger toute la saison.",tasks:["Service en terrasse","Prise de commande sur tablette","Encaissement"],profile:["Expérience en service","Néerlandais apprécié","Bonne résistance au rythme"]},
 {id:3,title:"Commis de cuisine",cat:"cuisine",company:"Le Comptoir de la Batte",city:"Liège",contract:"CDD",schedule:"continu",pay:"2 210 €",unit:"brut / mois",at:NOW-20*H,mine:true,
  desc:"Bistrot du marché de la Batte. CDD de 6 mois avec perspective de CDI.",tasks:["Préparations froides et desserts","Plonge batterie en fin de service","Réception des marchandises"],profile:["Débutant motivé accepté","Formation hôtelière appréciée"]},
 {id:4,title:"Barman / Barmaid",cat:"bar",company:"De Ketel",city:"Gand",contract:"Flexi-job",schedule:"soir",pay:"14,80 €",unit:"net / heure",at:NOW-30*H,tips:true,
  desc:"Bar à cocktails près du Korenmarkt. 3 à 4 soirs par semaine en flexi-job.",tasks:["Cocktails classiques et signature","Gestion de la caisse","Ouverture et fermeture du bar"],profile:["1 an de bar minimum","Néerlandais et anglais"]},
 {id:5,title:"Plongeur·euse",cat:"plonge",company:"Restaurant L'Écluse",city:"Namur",contract:"Étudiant",schedule:"soir",pay:"13,10 €",unit:"brut / heure",at:NOW-34*H,
  desc:"Restaurant gastronomique au bord de la Meuse. Jobiste du jeudi au samedi soir.",tasks:["Plonge vaisselle et batterie","Nettoyage de la cuisine en fin de service"],profile:["Statut étudiant","Ponctuel·le"]},
 {id:6,title:"Réceptionniste de nuit",cat:"hotel",company:"Hotel Scheldezicht",city:"Anvers",contract:"CDI",schedule:"soir",pay:"2 480 €",unit:"brut / mois + primes de nuit",at:NOW-50*H,
  desc:"Hôtel 4 étoiles de 82 chambres sur les quais de l'Escaut.",tasks:["Check-in tardifs et check-out matinaux","Audit de nuit","Sécurité de l'établissement"],profile:["Néerlandais, anglais et français","Expérience Opera ou Mews appréciée"]},
 {id:7,title:"Chef de cuisine",cat:"management",company:"Auberge du Vieux Moulin",city:"Durbuy",contract:"CDI",schedule:"coupe",pay:"3 400 – 3 900 €",unit:"brut / mois",at:NOW-60*H,housing:true,
  desc:"Auberge de 50 couverts et 12 chambres. Cuisine de terroir ardennais, carte courte.",tasks:["Diriger une brigade de 4 personnes","Élaborer la carte et gérer le food cost","Commandes et relations producteurs"],profile:["5 ans d'expérience dont 2 comme chef","Logement de fonction possible"]},
 {id:8,title:"Manager de salle",cat:"management",company:"Grand-Place 7",city:"Mons",contract:"CDI",schedule:"coupe",pay:"3 050 €",unit:"brut / mois",at:NOW-74*H,
  desc:"Restaurant-brasserie de 120 couverts sur la Grand-Place.",tasks:["Encadrer 8 serveurs","Planning et caisse","Accueil des groupes"],profile:["3 ans comme responsable de salle","Bilingue FR/NL apprécié"]},
 {id:9,title:"Pizzaiolo",cat:"cuisine",company:"Pizzeria Sambre",city:"Charleroi",contract:"CDI",schedule:"soir",pay:"2 400 €",unit:"brut / mois",at:NOW-80*H,
  desc:"Pizzeria napolitaine avec four à bois. 5 soirs par semaine.",tasks:["Préparation des pâtons","Cuisson au four à bois"],profile:["Expérience au four à bois exigée"]},
 {id:10,title:"Serveur·euse saison",cat:"salle",company:"Zeedijk Brasserie",city:"Ostende",contract:"CDD",schedule:"continu",pay:"15,20 €",unit:"brut / heure",at:NOW-96*H,housing:true,tips:true,
  desc:"Brasserie de digue de mer. Contrat d'avril à septembre.",tasks:["Service en salle et terrasse","Préparation des boissons"],profile:["Néerlandais exigé","Disponible les week-ends"]},
 {id:11,title:"Barista",cat:"bar",company:"Café Grand-Rue",city:"Louvain-la-Neuve",contract:"Étudiant",schedule:"continu",pay:"12,90 €",unit:"brut / heure",at:NOW-110*H,
  desc:"Coffee-shop de spécialité au centre. Horaires adaptés aux cours.",tasks:["Espresso et latte art","Vente au comptoir"],profile:["Statut étudiant","Formation barista offerte"]},
 {id:12,title:"Valet / Femme de chambre",cat:"hotel",company:"Hôtel Louise 210",city:"Bruxelles",contract:"CDI",schedule:"continu",pay:"2 150 €",unit:"brut / mois",at:NOW-130*H,
  desc:"Boutique-hôtel de 40 chambres avenue Louise. Horaire de jour, 38 h.",tasks:["Remise en état des chambres","Contrôle du minibar"],profile:["Expérience en hôtellerie appréciée"]},
 {id:13,title:"Sous-chef",cat:"cuisine",company:"Bistro Eilandje",city:"Anvers",contract:"CDI",schedule:"coupe",pay:"3 100 €",unit:"brut / mois",at:NOW-14*H,
  desc:"Bistro moderne de 60 couverts. Le chef cherche son bras droit.",tasks:["Remplacer le chef en son absence","Encadrer 3 commis"],profile:["3 ans en cuisine","Néerlandais courant"]},
 {id:14,title:"Runner événement",cat:"salle",company:"Atomium Events Traiteur",city:"Bruxelles",contract:"Extra",schedule:"soir",pay:"17 €",unit:"brut / heure",at:NOW-3*H,urgent:"soir",extra72:true,
  desc:"Réception de 400 personnes ce soir. 18 h – 1 h, repas offert.",tasks:["Débarrassage","Réassort des buffets"],profile:["Tenue noire","Aucune expérience exigée"]}
];
/* Candidates already received (demo) */
const applications = [
 {jobId:1,name:"Youssef",phone:"+32 478 21 44 90",exp:"3–5 ans",avail:"Immédiate",langs:["FR","NL"],statut:"Salarié",commune:"1050 Ixelles",at:NOW-3*H},
 {jobId:1,name:"Lise",phone:"+32 491 55 02 17",exp:"1–2 ans",avail:"Dans 2 semaines",langs:["FR","EN"],statut:"Flexi-job",commune:"Schaerbeek",at:NOW-4*H},
 {jobId:3,name:"Nathan",phone:"+32 472 80 33 61",exp:"Débutant",avail:"Immédiate",langs:["FR"],statut:"Demandeur d'emploi",commune:"4020 Liège",at:NOW-10*H}
];
let nextId = 100;

/* ---------- Helpers ---------- */
const $ = (s,r=document)=>r.querySelector(s);
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const initials = s => esc(String(s).split(/\s+/).filter(w=>/^[A-Za-zÀ-ÿ]/.test(w)).slice(0,2).map(w=>w[0]).join("").toUpperCase());
function ago(ts){const h=Math.floor((Date.now()-ts)/H); if(h<1) return LANG==="nl"?"Zonet":"À l'instant"; if(h<24) return (LANG==="nl"?"":"Il y a ")+h+" h"+(LANG==="nl"?" geleden":""); const d=Math.floor(h/24); return d===1?(LANG==="nl"?"Gisteren":"Hier"):(LANG==="nl"?d+" dagen geleden":"Il y a "+d+" j");}
const isNew = j => Date.now()-j.at < 24*H;
const urgentLabel = (u,j) => (j&&j.shiftLabel)?"Urgent · "+j.shiftLabel:(u==="soir"?"Urgent · ce soir":"Urgent · ce week-end");
const X72 = 72*H;
const expiresAt = j => j.extra72 ? j.at+X72 : j.at+30*24*H;
const isLive = j => Date.now() < expiresAt(j);
const liveJobs = () => jobs.filter(isLive);
const STATUTS = ["Salarié","Étudiant","Flexi-job","Extra","Demandeur d'emploi"];
const eur = n => n.toLocaleString("fr-BE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
let toastTimer;
function toast(msg){const el=$("#toast");el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3200);}
const ICON = {
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  wa:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
  back:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>'
};
function badges(j,full){
  let b="";
  if(boosted(j)) b+=`<span class="tag b-boost">★ En tête</span>`;
  if(j.urgent) b+=`<span class="tag b-urgent">${esc(urgentLabel(j.urgent,j))}</span>`;
  if(j.extra72) b+=`<span class="tag b-x72">Extra 72 h · encore ${Math.max(1,Math.ceil((expiresAt(j)-Date.now())/H))} h</span>`;
  if(isNew(j)) b+=`<span class="tag b-new">Nouveau</span>`;
  if(j.housing) b+=`<span class="tag b-house">Logement possible</span>`;
  if(j.tips) b+=`<span class="tag b-tips">Pourboires</span>`;
  return b;
}
const boosted = j => !!j.boost && Date.now()-j.at < BOOST_DAYS*24*H;
const sorted = () => liveJobs().sort((a,b)=>(boosted(b)?1:0)-(boosted(a)?1:0) || b.at-a.at);

/* ---------- State ---------- */
const F = {q:"",loc:"",chip:"",contract:"",schedule:"",urgent:false,x72:false};
const CHIPS = [["cat","cuisine","Cuisine"],["cat","salle","Salle"],["cat","bar","Bar"],["cat","plonge","Plonge"],["cat","hotel","Hôtel/Réception"],["cat","management","Management"],["contract","extra","Extra/Flexi"],["contract","etudiant","Étudiant"]];
function matches(j){
  if(F.q){const q=norm(F.q).trim(); const hay=norm([j.title,j.company,CATS[j.cat],j.desc,j.city].join(" ")); if(!q.split(/\s+/).every(w=>hay.includes(w))) return false;}
  if(F.loc){ if(F.loc.startsWith("p:")){ if(PROV[j.city]!==F.loc.slice(2)) return false;} else if(j.city!==F.loc.slice(2)) return false; }
  if(F.chip){const [type,v]=F.chip.split(":");
    if(type==="cat" && j.cat!==v) return false;
    if(type==="contract" && v==="extra" && !["Extra","Flexi-job"].includes(j.contract)) return false;
    if(type==="contract" && v==="etudiant" && j.contract!=="Étudiant") return false;}
  if(F.contract && j.contract!==F.contract) return false;
  if(F.schedule && j.schedule!==F.schedule) return false;
  if(F.urgent && !j.urgent) return false;
  if(F.x72 && !j.extra72) return false;
  return true;
}

/* ---------- Views ---------- */
function jobCard(j){
  return `<li><a class="job${boosted(j)?" boost":""}" href="#offre-${j.id}" data-testid="job">
    <div class="job-top"><span class="avatar" aria-hidden="true">${initials(j.company)}</span>
      <div class="job-main"><h3>${esc(j.title)}</h3><p class="co">${esc(j.company)} · ${esc(j.city)}</p></div>
      <div class="pay">${esc(j.pay)}<small>${esc(j.unit.split(" ").slice(0,3).join(" "))}</small></div></div>
    <div class="meta"><span class="tag">${esc(j.contract)}</span><span class="tag">${SCHEDULES[j.schedule]}</span>${badges(j)}</div>
    <div class="job-foot"><span>${ago(j.at)}</span><b>${t("apply30")} →</b></div></a></li>`;
}
function locOptions(sel){
  const cities=Object.keys(PROV).sort((a,b)=>a.localeCompare(b,"fr"));
  return `<option value="">${t("all_be")}</option><optgroup label="Provinces">${PROVINCES.map(p=>`<option value="p:${esc(p)}"${sel==="p:"+p?" selected":""}>${esc(p)}</option>`).join("")}</optgroup>
  <optgroup label="Villes">${cities.map(c=>`<option value="c:${esc(c)}"${sel==="c:"+c?" selected":""}>${esc(c)}</option>`).join("")}</optgroup>`;
}
/* Photo de la page d'accueil : mettre le chemin de l'image (ex. "assets/img/accueil.webp"). Vide = illustration. */
const HERO_PHOTO = "assets/img/accueil.webp";
const HERO_ILLU = '<svg class="hero-illu" viewBox="0 0 460 470" aria-hidden="true"><circle cx="250" cy="250" r="200" fill="var(--surface-2)"/><g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120c-10-18 10-30 0-48" opacity=".55"/><path d="M200 108c-10-18 10-30 0-48" opacity=".55"/><path d="M250 120c-10-18 10-30 0-48" opacity=".55"/><ellipse cx="200" cy="318" rx="150" ry="26" fill="var(--surface)"/><path d="M80 300a120 120 0 0 1 240 0z" fill="var(--accent-soft)"/><path d="M70 300h260"/><path d="M200 180v-14"/><circle cx="200" cy="160" r="8" fill="var(--surface)"/><path d="M118 262a86 86 0 0 1 36-52" opacity=".6"/><path d="M350 170h44l-5 46a17 17 0 0 1-34 0z" fill="var(--surface)"/><path d="M372 233v70"/><path d="M350 304h44"/></g><g fill="var(--sage)"><ellipse cx="96" cy="350" rx="16" ry="7" transform="rotate(-24 96 350)"/><ellipse cx="300" cy="358" rx="14" ry="6" transform="rotate(18 300 358)"/></g></svg>';
function heroVisual(live,urgentCount){
  const latest=[...live].sort((a,b)=>b.at-a.at)[0];
  return `<div class="hero-visual">
    <div class="hero-photo">${HERO_PHOTO?`<img src="${HERO_PHOTO}" alt="" width="447" height="447">`:HERO_ILLU}</div>
    ${latest?`<a class="hero-card" href="#offre-${latest.id}"><span class="tag b-new">Nouveau · ${esc(ago(latest.at).toLowerCase())}</span><b>${esc(latest.title)}</b><span>${esc(latest.company)} · ${esc(latest.city)}</span><span class="hero-pay">${esc(latest.pay)}</span></a>`:""}
    ${urgentCount?`<span class="hero-badge">${urgentCount} offre${urgentCount>1?"s":""} urgente${urgentCount>1?"s":""}</span>`:""}
  </div>`;
}
function viewHome(){
  const live=liveJobs(), urgentCount=live.filter(j=>j.urgent).length, x72Count=live.filter(j=>j.extra72).length;
  return `<section class="hero"><div class="wrap">
    <span class="live" aria-live="polite"><i aria-hidden="true"></i><span id="activeCount">${live.length}</span>&nbsp;${t("active")}</span>
    <h1>${t("hero_a")} <em>${t("hero_b")}</em></h1>
    <p class="hero-sub">${t("hero_sub")}</p>
    ${heroVisual(live,urgentCount)}
    <form class="search" role="search" id="searchForm">
      <div class="field-ico">${ICON.search}<label class="sr" for="q">Métier</label><input id="q" type="search" placeholder="${t("search_ph")}" value="${esc(F.q)}" autocomplete="off"></div>
      <div class="field-ico">${ICON.pin}<label class="sr" for="loc">Ville ou province</label><select id="loc">${locOptions(F.loc)}</select></div>
      <button class="btn btn-primary" type="submit">${t("search")}</button>
    </form>
    <div class="chips" role="group" aria-label="Catégories">
      <button type="button" class="chip urgent-chip" id="urgentChip" aria-pressed="${F.urgent}">${t("urgent_only")} (${urgentCount})</button>
      <button type="button" class="chip urgent-chip" id="x72Chip" aria-pressed="${F.x72}">${t("x72")} (${x72Count})</button>
      ${CHIPS.map(([ty,v,l])=>`<button type="button" class="chip" data-chip="${ty}:${v}" aria-pressed="${F.chip===ty+":"+v}">${l}</button>`).join("")}
    </div>
  </div></section>
  <div class="wrap board">
    <aside class="filters" aria-label="Filtres">
      <label for="fContract">${t("contract")}<select id="fContract"><option value="">${t("any")}</option>${CONTRACTS.map(c=>`<option${F.contract===c?" selected":""}>${c}</option>`).join("")}</select></label>
      <label for="fSchedule">${t("schedule")}<select id="fSchedule"><option value="">${t("any")}</option>${Object.entries(SCHEDULES).map(([k,v])=>`<option value="${k}"${F.schedule===k?" selected":""}>${v}</option>`).join("")}</select></label>
      <button type="button" class="reset" id="resetF">${t("reset")}</button>
    </aside>
    <section aria-labelledby="listTitle" style="display:grid;gap:14px;min-width:0">
      <div class="list-head"><h2 id="listTitle">${t("latest")}</h2><span id="resCount" aria-live="polite"></span></div>
      <ul class="jobs" id="jobList"></ul>
      <div class="emp-banner"><h3>${t("emp_t")}</h3><p>${t("emp_p")} ${FREE?`<b>Publication gratuite ${FREE_LABEL}.</b>`:"Annonce dès 69 € HTVA, Extra urgent 72 h à 29 €."}</p><a class="btn" href="#publier">${t("cta_post")}</a></div>
      <div class="app-banner"><div><h3>${t("app_t")}</h3><p>${t("app_p")}</p></div><a class="btn btn-primary" href="app/">${t("app_cta")}</a></div>
    </section>
  </div>`;
}
function renderList(){
  const list=sorted().filter(matches);
  $("#jobList").innerHTML = list.length? list.map(jobCard).join("") : `<li class="empty"><p>${t("no_result")}</p><button class="btn btn-ghost" type="button" id="resetF2">${t("reset")}</button></li>`;
  $("#resCount").textContent = list.length+" "+(list.length===1?t("result"):t("results"));
  const r2=$("#resetF2"); if(r2) r2.onclick=resetFilters;
}
function resetFilters(){Object.assign(F,{q:"",loc:"",chip:"",contract:"",schedule:"",urgent:false,x72:false}); render();}
function bindHome(){
  renderList();
  $("#q").addEventListener("input",e=>{F.q=e.target.value;renderList();});
  $("#loc").addEventListener("change",e=>{F.loc=e.target.value;renderList();});
  $("#searchForm").addEventListener("submit",e=>{e.preventDefault();$("#listTitle").scrollIntoView({behavior:"smooth",block:"start"});});
  document.querySelectorAll("[data-chip]").forEach(b=>b.addEventListener("click",()=>{
    F.chip = F.chip===b.dataset.chip ? "" : b.dataset.chip;
    document.querySelectorAll("[data-chip]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.chip===F.chip));
    renderList();}));
  $("#urgentChip").addEventListener("click",e=>{F.urgent=!F.urgent;e.currentTarget.setAttribute("aria-pressed",F.urgent);renderList();});
  $("#x72Chip").addEventListener("click",e=>{F.x72=!F.x72;e.currentTarget.setAttribute("aria-pressed",F.x72);renderList();});
  $("#fContract").addEventListener("change",e=>{F.contract=e.target.value;renderList();});
  $("#fSchedule").addEventListener("change",e=>{F.schedule=e.target.value;renderList();});
  $("#resetF").addEventListener("click",resetFilters);
}
function waLink(j){return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Bonjour, je souhaite postuler pour "${j.title}" chez ${j.company} (${j.city}), vu sur ${BRAND}.`)}`;}

function viewDetail(j){
  if(!j||!isLive(j)) return `<div class="wrap page"><div class="empty"><p>${j?"Cette offre a expiré.":"Cette offre n'existe plus."}</p><a class="btn btn-primary" href="#offres">${t("back")}</a></div></div>`;
  const ctas=`<a class="btn btn-primary btn-block" href="#postuler-${j.id}">${t("apply30")}</a>
    <a class="btn btn-wa btn-block" href="${waLink(j)}" target="_blank" rel="noopener">${ICON.wa} ${t("apply_wa")}</a>`;
  return `<div class="wrap page">
    <a class="back" href="#offres">${ICON.back} ${t("back")}</a>
    <div class="detail-grid">
      <article style="display:grid;gap:20px;min-width:0">
        <div class="detail-head">
          <span class="eyebrow">${CATS[j.cat]} · ${ago(j.at)}</span>
          <h1>${esc(j.title)}</h1>
          <p style="font-weight:700;color:var(--ink-2)">${esc(j.company)} · ${esc(j.city)} <span style="font-weight:500;color:var(--muted)">(${esc(PROV[j.city]||"")})</span></p>
          <div class="meta" style="margin:0">${badges(j)}</div>
        </div>
        <dl class="facts">
          <div><dt>Contrat</dt><dd>${esc(j.contract)}</dd></div>
          <div><dt>Horaire</dt><dd>${SCHEDULES[j.schedule]}</dd></div>
          <div><dt>Salaire indicatif</dt><dd>${esc(j.pay)}</dd></div>
          <div><dt>Base</dt><dd style="font-weight:600;font-size:.9rem">${esc(j.unit)}</dd></div>
        </dl>
        <div class="prose">
          <p>${esc(j.desc)}</p>
          ${j.tasks&&j.tasks.length?`<h2>Vos missions</h2><ul>${j.tasks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
          ${j.profile&&j.profile.length?`<h2>Profil recherché</h2><ul>${j.profile.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
          <p style="font-size:.85rem;color:var(--muted)">Commission paritaire 302 (Horeca). Salaire indicatif communiqué par l'employeur.</p>
        </div>
      </article>
      <aside class="side-box desktop-only card">${ctas}<p style="font-size:.85rem;color:var(--muted);text-align:center">Sans compte · Gratuit pour les candidats</p></aside>
    </div>
    <div class="apply-bar"><a class="btn btn-primary" href="#postuler-${j.id}">${t("apply30")}</a><a class="btn btn-wa" href="${waLink(j)}" target="_blank" rel="noopener" aria-label="${t("apply_wa")}">${ICON.wa}</a></div>
  </div>`;
}

function seg(name,opts,type="radio",checked){return `<div class="seg">${opts.map((o,i)=>`<input type="${type}" name="${name}" id="${name}-${i}" value="${esc(o)}"${(Array.isArray(checked)?checked.includes(o):checked===o)?" checked":""}><label for="${name}-${i}">${esc(o)}</label>`).join("")}</div>`;}
const drafts={};
function viewApply(j){
  if(!j) return viewDetail(null);
  const d=drafts[j.id]||{exp:"1–2 ans",avail:"Immédiate",langs:["FR"]};
  return `<div class="wrap page" style="max-width:640px">
    <a class="back" href="#offre-${j.id}">${ICON.back} ${esc(j.title)}</a>
    <div style="display:grid;gap:6px"><span class="eyebrow">${esc(j.company)} · ${esc(j.city)}</span><h1 style="font-size:1.9rem">${t("apply30")}</h1><p style="color:var(--ink-2)">Pas de compte. L'employeur vous rappelle directement.</p></div>
    <form id="applyForm" class="card" novalidate>
      <div class="row2">
        <div class="fld" id="f-name"><label for="a-name">${t("firstname")} *</label><input id="a-name" type="text" autocomplete="given-name" required value="${esc(d.name||"")}"></div>
        <div class="fld" id="f-phone"><label for="a-phone">${t("phone")} *</label><input id="a-phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+32 4.. .. .. .." required value="${esc(d.phone||"")}"></div>
      </div>
      <fieldset class="fld" id="f-statut"><legend>${t("statut")} *</legend>${seg("statut",STATUTS,"radio",d.statut)}</fieldset>
      <div class="fld" id="f-commune" style="max-width:280px"><label for="a-commune">${t("commune")} *</label><input id="a-commune" type="text" autocomplete="address-level2" maxlength="40" placeholder="Ex. 1050 ou Ixelles" value="${esc(d.commune||"")}"></div>
      <div class="fld" id="f-email"><label for="a-email">${t("email")}</label><input id="a-email" type="email" autocomplete="email" value="${esc(d.email||"")}"></div>
      <fieldset class="fld"><legend>${t("exp")}</legend>${seg("exp",["Débutant","1–2 ans","3–5 ans","5 ans +"],"radio",d.exp)}</fieldset>
      <fieldset class="fld"><legend>${t("avail")}</legend>${seg("avail",["Immédiate","Ce week-end","Dans 2 semaines","Extra / flexi"],"radio",d.avail)}</fieldset>
      <fieldset class="fld"><legend>${t("langs")}</legend>${seg("langs",["FR","NL","EN"],"checkbox",d.langs)}</fieldset>
      <div class="fld" id="f-cv"><label for="a-cv">${t("cv")}</label><div class="file"><input id="a-cv" type="file" accept=".pdf,.doc,.docx,image/*"></div><span class="hint">PDF, Word ou photo de votre CV. 5 Mo max.</span></div>
      <div class="fld" id="f-gdpr"><label class="check"><input type="checkbox" id="a-gdpr"${d.gdpr?" checked":""}> <span>J'accepte que ${BRAND} transmette ma candidature à cet employeur et conserve mes données 6 mois (RGPD). *</span></label></div>
      <button class="btn btn-primary btn-block" type="submit">${t("send")}</button>
      <div class="or">ou</div>
      <a class="btn btn-wa btn-block" href="${waLink(j)}" target="_blank" rel="noopener">${ICON.wa} ${t("apply_wa")}</a>
    </form>
  </div>`;
}
function setErr(id,msg){const f=$("#"+id); if(!f) return; f.classList.toggle("err",!!msg); const old=f.querySelector(".errmsg"); if(old) old.remove(); if(msg) f.insertAdjacentHTML("beforeend",`<span class="errmsg" role="alert">${esc(msg)}</span>`);}
function bindApply(j){
  if(!j) return;
  $("#applyForm").addEventListener("input",e=>{const fd=new FormData(e.currentTarget);
    drafts[j.id]={statut:fd.get("statut"),commune:$("#a-commune").value,name:$("#a-name").value,phone:$("#a-phone").value,email:$("#a-email").value,exp:fd.get("exp"),avail:fd.get("avail"),langs:fd.getAll("langs"),gdpr:$("#a-gdpr").checked};});
  $("#applyForm").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#a-name").value.trim(), phone=$("#a-phone").value.trim(), gdpr=$("#a-gdpr").checked;
    setErr("f-name",name?"":"Indiquez votre prénom.");
    const email=$("#a-email").value.trim(), cv=$("#a-cv").files[0], cvOk=!cv||cv.size<=5*1024*1024;
    setErr("f-phone",phoneOk(phone)?"":"Indiquez un numéro valide, par ex. +32 470 12 34 56.");
    setErr("f-email",emailOk(email)?"":"Adresse email invalide, ou laissez le champ vide.");
    setErr("f-cv",cvOk?"":"Fichier trop lourd : 5 Mo maximum.");
    const fd=new FormData(e.target), statut=fd.get("statut"), commune=$("#a-commune").value.trim();
    setErr("f-statut",statut?"":"Choisissez votre statut.");
    setErr("f-commune",commune.length>=2?"":"Indiquez votre commune ou code postal.");
    setErr("f-gdpr",gdpr?"":"Cochez la case pour que l'employeur puisse recevoir votre candidature.");
    if(!name||!gdpr||!phoneOk(phone)||!emailOk(email)||!cvOk||!statut||commune.length<2){ const first=document.querySelector(".fld.err input"); if(first) first.focus(); return; }
    delete drafts[j.id];
    applications.push({jobId:j.id,name,phone,email,statut,commune,exp:fd.get("exp"),avail:fd.get("avail"),langs:fd.getAll("langs"),cv:cv?cv.name:"",at:Date.now(),fresh:true});
    $("#app").innerHTML=`<div class="wrap page" style="max-width:640px"><div class="card done" data-testid="apply-done">
      <span class="ok">${ICON.check}</span><h1>Candidature envoyée</h1>
      <p><b>${esc(j.company)}</b> a reçu votre profil pour <b>${esc(j.title)}</b>. Gardez votre téléphone à portée : les employeurs Horeca rappellent souvent dans la journée.</p>
      <div class="actions" id="doneActions" style="pointer-events:none"><a class="btn btn-primary" href="#offres">Voir d'autres offres</a><a class="btn btn-ghost" href="#employeur">Vue employeur (démo)</a></div></div></div>`;
    window.scrollTo(0,0);
    setTimeout(()=>{const da=$("#doneActions"); if(da) da.style.pointerEvents="";},600); /* évite qu'un double-tap sur Envoyer ouvre un lien de l'écran de confirmation */
  });
}

/* ---------- Publish ---------- */
const PLANS = {essentiel:{name:"Annonce",price:69,desc:"30 jours en ligne, candidatures illimitées par téléphone, email et WhatsApp."},
  boost:{name:"Annonce Boost",price:99,desc:"30 jours en ligne + 7 jours en tête de liste, badge Urgent, alerte WhatsApp aux candidats."},
  extra:{name:"Extra urgent 72 h",price:29,desc:"Pour un shift ce soir ou ce week-end. Badge Urgent, l'annonce expire automatiquement après 72 h."}};
const ITW = 290;
const ITW_TXT = `Le recruteur ${BRAND} interviewe vos candidats et vous présente les 3 meilleurs en 7 jours`;
const GUARANTEE = `Garantie ${BRAND} : moins de 5 candidatures en 7 jours ? Votre annonce est prolongée gratuitement de 30 jours.`;
const REG_NOTE = "Service de recrutement-sélection proposé conformément à l'enregistrement régional (Bruxelles, Wallonie, Flandre).";
const LAUNCH_CODE = "FONDATEUR50";
/* Lancement gratuit : changer la date ici suffit. Après cette date, les prix normaux reviennent. */
const FREE_UNTIL = "2027-06-30", FREE_LABEL = "jusqu'au 30 juin 2027";
const FREE = Date.now() < Date.parse(FREE_UNTIL+"T23:59:59");
const BOOST_DAYS = 7;
const pub = {step:1,title:"",cat:"cuisine",contract:"CDI",schedule:"coupe",pay:"",unit:"brut / mois",city:"Bruxelles",urgent:"",desc:"",company:"",contact:"",phone:"",email:"",housing:false,tips:false,plan:"boost",interview:false,method:"bancontact",paying:false,done:null,code:"",shiftDate:"",shiftTime:""};
const codeOk = () => FREE || pub.code.trim().toUpperCase()===LAUNCH_CODE;
function pubTotal(){const base=PLANS[pub.plan].price, disc=codeOk()?base:0, itw=(!FREE&&pub.interview)?ITW:0;
  const ht=base-disc+itw; const tva=Math.round(ht*21)/100; return {base,disc,itw,ht,tva,ttc:Math.round((ht+tva)*100)/100};}
function payLabel(){const tt=pubTotal().ttc; return tt>0?`${t("pay")} ${eur(tt)}`:(LANG==="nl"?"Gratis publiceren":"Publier gratuitement");}
function totalsHtml(){const tot=pubTotal(); return `<div><span>${esc(PLANS[pub.plan].name)}</span><span>${eur(tot.base)}</span></div>${tot.disc?`<div style="color:var(--sage);font-weight:700"><span>${FREE?"Lancement gratuit":"Code "+LAUNCH_CODE}</span><span>−${eur(tot.disc)}</span></div>`:""}${tot.itw?`<div><span>Option Shortlist</span><span>${eur(tot.itw)}</span></div>`:""}<div><span>Sous-total HTVA</span><span>${eur(tot.ht)}</span></div><div><span>TVA 21 %</span><span>${eur(tot.tva)}</span></div><div class="grand"><span>Total TVAC</span><span>${eur(tot.ttc)}</span></div>`;}
const phoneOk = v => {const d=String(v).replace(/\D/g,""); return /^\+?[0-9 ().\/-]+$/.test(String(v).trim()) && d.length>=9 && d.length<=15;};
const emailOk = v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const todayISO = () => {const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10);};
function shiftLabel(){ if(!pub.shiftDate) return ""; const d=new Date(pub.shiftDate+"T12:00:00");
  return d.toLocaleDateString("fr-BE",{weekday:"short",day:"2-digit",month:"2-digit"})+(pub.shiftTime.trim()?", "+pub.shiftTime.trim():""); }
function previewJob(){const x=pub.plan==="extra";
  return {id:0,title:pub.title||"Intitulé du poste",company:pub.company||"Votre établissement",city:pub.city,contract:pub.contract,schedule:pub.schedule,
  pay:pub.pay||"Salaire",unit:pub.unit,at:Date.now(),urgent:(pub.plan==="boost"||x)?(pub.urgent||"soir"):pub.urgent,shiftLabel:x?shiftLabel():"",extra72:x,housing:pub.housing,tips:pub.tips,boost:pub.plan==="boost"};}
function viewPublish(){
  if(pub.done){const j=pub.done; return `<div class="wrap page" style="max-width:640px"><div class="card done" data-testid="pub-done">
    <span class="ok">${ICON.check}</span><h1>Votre annonce est en ligne</h1>
    <p>${j.free?`${FREE?"Annonce publiée gratuitement pendant le lancement":"Annonce offerte avec le code "+LAUNCH_CODE}${j.interview?" (Shortlist payée)":""}`:"Paiement accepté (démo)"}. <b>${esc(j.title)}</b> ${j.boost?`est épinglée en tête de liste pendant ${BOOST_DAYS} jours, avec badge Urgent. Les candidats correspondants reçoivent une alerte WhatsApp.`:j.extra72?`est en ligne avec le badge Urgent et expire automatiquement dans 72 h.`:"apparaît maintenant en haut des dernières offres, pour 30 jours."} Les candidatures arrivent dans « Mes annonces ».${pub.lastItw?` Shortlist : ${ITW_TXT.charAt(0).toLowerCase()+ITW_TXT.slice(1)}.`:""}</p>
    <div class="actions"><a class="btn btn-primary" href="#offres">Voir dans la liste</a><a class="btn btn-ghost" href="#employeur">${t("my_title")}</a><button class="btn btn-ghost" type="button" id="pubAgain">Publier une autre offre</button></div></div></div>`;}
  const s=pub.step, pct=Math.round(s/3*100);
  let body="";
  if(s===1) body=`
    <div class="fld" id="f-title"><label for="p-title">Intitulé du poste *</label><input id="p-title" type="text" data-k="title" value="${esc(pub.title)}" placeholder="Ex. Chef de partie, Serveur·euse, Barista"></div>
    <div class="row2">
      <div class="fld"><label for="p-cat">Catégorie</label><select id="p-cat" data-k="cat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}"${pub.cat===k?" selected":""}>${v}</option>`).join("")}</select></div>
      <div class="fld"><label for="p-city">Ville *</label><select id="p-city" data-k="city">${Object.keys(PROV).sort((a,b)=>a.localeCompare(b,"fr")).map(c=>`<option${pub.city===c?" selected":""}>${c}</option>`).join("")}</select></div>
    </div>
    <fieldset class="fld"><legend>Type de contrat</legend>${seg("p-contract",CONTRACTS,"radio",pub.contract)}</fieldset>
    <fieldset class="fld"><legend>Horaire</legend><div class="seg">${Object.entries(SCHEDULES).map(([k,v],i)=>`<input type="radio" name="p-schedule" id="p-sch-${i}" value="${k}"${pub.schedule===k?" checked":""}><label for="p-sch-${i}">${v}</label>`).join("")}</div></fieldset>
    <div class="row2">
      <div class="fld"><label for="p-pay">Salaire ou taux indicatif</label><input id="p-pay" type="text" data-k="pay" value="${esc(pub.pay)}" placeholder="Ex. 2 600 € ou 15,50 €"></div>
      <div class="fld"><label for="p-unit">Base</label><select id="p-unit" data-k="unit">${["brut / mois","brut / heure","net / heure"].map(u=>`<option${pub.unit===u?" selected":""}>${u}</option>`).join("")}</select></div>
    </div>
    <fieldset class="fld"><legend>Urgence</legend><div class="seg">${[["","Pas urgent"],["soir","Ce soir"],["weekend","Ce week-end"]].map(([v,l],i)=>`<input type="radio" name="p-urgent" id="p-urg-${i}" value="${v}"${pub.urgent===v?" checked":""}><label for="p-urg-${i}">${l}</label>`).join("")}</div></fieldset>
    <div class="fld"><label for="p-desc">Description courte</label><textarea id="p-desc" data-k="desc" placeholder="L'établissement, l'équipe, les missions, ce que vous offrez.">${esc(pub.desc)}</textarea></div>`;
  if(s===2) body=`
    <div class="fld" id="f-company"><label for="p-company">Nom de l'établissement *</label><input id="p-company" type="text" data-k="company" value="${esc(pub.company)}" autocomplete="organization" placeholder="Ex. Brasserie du Parc"></div>
    <div class="row2">
      <div class="fld"><label for="p-contact">Personne de contact</label><input id="p-contact" type="text" data-k="contact" value="${esc(pub.contact)}" autocomplete="name"></div>
      <div class="fld" id="f-pphone"><label for="p-phone">Téléphone *</label><input id="p-phone" type="tel" data-k="phone" value="${esc(pub.phone)}" inputmode="tel" placeholder="+32 ..."></div>
    </div>
    <div class="fld" id="f-pemail"><label for="p-email">Email pour recevoir les candidatures</label><input id="p-email" type="email" data-k="email" value="${esc(pub.email)}" autocomplete="email"></div>
    <div class="fld"><span class="lbl">Avantages</span>
      <label class="check"><input type="checkbox" id="p-housing" data-k="housing"${pub.housing?" checked":""}> Logement possible</label>
      <label class="check"><input type="checkbox" id="p-tips" data-k="tips"${pub.tips?" checked":""}> Pourboires</label></div>`;
  if(s===3){ body=`
    <fieldset class="fld"><legend>Choisissez votre formule <span style="font-weight:500;color:var(--muted)">${FREE?"(gratuit pendant le lancement)":"(prix HTVA)"}</span></legend><div class="plans">${Object.entries(PLANS).map(([k,p])=>`<div class="plan"><input type="radio" name="p-plan" id="plan-${k}" value="${k}"${pub.plan===k?" checked":""}><label for="plan-${k}"><b>${p.name}</b><span class="price">${FREE?`<s style="font-size:.9rem;color:var(--muted)">${p.price} €</s> 0 €`:`${p.price} €`}</span><span class="desc">${p.desc}</span></label></div>`).join("")}</div></fieldset>
    <div class="row2" id="shiftFields"${pub.plan==="extra"?"":" hidden"}>
      <div class="fld" id="f-sdate"><label for="p-sdate">Date du shift *</label><input id="p-sdate" type="date" data-k="shiftDate" min="${todayISO()}" value="${esc(pub.shiftDate)}"></div>
      <div class="fld" id="f-stime"><label for="p-stime">Horaire du shift *</label><input id="p-stime" type="text" data-k="shiftTime" maxlength="30" placeholder="Ex. 18 h – 1 h" value="${esc(pub.shiftTime)}"></div>
    </div>
    ${FREE?"":`<div class="addon"><label class="check"><input type="checkbox" id="p-itw" data-k="interview"${pub.interview?" checked":""}> <span><b>Option Shortlist, +${ITW} € HTVA.</b><br>${ITW_TXT}.</span></label></div>`}
    <p class="note" id="guarNote"${pub.plan==="extra"?" hidden":""}><b>${GUARANTEE.split(" : ")[0]} :</b> ${GUARANTEE.split(" : ")[1]}</p>
    ${FREE?`<p class="launch" role="note"><b>Lancement :</b> publication gratuite ${FREE_LABEL}. Aucun paiement demandé.</p>`:`<div class="fld" id="f-code" style="max-width:320px"><label for="p-code">Code de lancement</label><input id="p-code" type="text" data-k="code" value="${esc(pub.code)}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Facultatif"><span class="hint" id="codeHint" aria-live="polite">${codeOk()?"✓ Code appliqué : annonce offerte (hors Shortlist).":"Offre de lancement : gratuit 3 mois pour les 50 premiers établissements."}</span></div>`}
    <fieldset class="fld" id="payMethod"${pubTotal().ttc>0?"":" hidden"}><legend>Moyen de paiement</legend><div class="seg"><input type="radio" name="p-method" id="pm-0" value="bancontact"${pub.method==="bancontact"?" checked":""}><label for="pm-0">Bancontact</label><input type="radio" name="p-method" id="pm-1" value="carte"${pub.method==="carte"?" checked":""}><label for="pm-1">Carte Visa / Mastercard</label></div></fieldset>
    <div class="total" id="totals">${totalsHtml()}</div>
    ${FREE?"":`<p class="paynote"><span class="paylogos"><span>Bancontact</span><span>VISA</span><span>MC</span></span> Paiement Bancontact / carte (démo). Aucun débit réel. Facture avec n° TVA envoyée par email.</p>`}`;}
  const nav = `<div class="step-nav">${s>1?`<button type="button" class="btn btn-ghost" id="prevStep"${pub.paying?" disabled":""}>${t("prev")}</button>`:""}
    ${s<3?`<button type="submit" class="btn btn-primary">${t("next")}</button>`:`<button type="submit" class="btn btn-primary" id="payBtn"${pub.paying?" disabled":""}>${pub.paying?`<span class="spinner" aria-hidden="true"></span> Publication en cours…`:payLabel()}</button>`}</div>`;
  return `<div class="wrap page">
    <div style="display:grid;gap:6px"><span class="eyebrow">Espace employeur</span><h1 style="font-size:clamp(1.8rem,6vw,2.4rem)">${t("cta_post")}</h1><p style="color:var(--ink-2)">${FREE?`3 étapes, environ 3 minutes. <b>Gratuit ${FREE_LABEL}.</b> En version finale, la publication se fait depuis votre compte employeur gratuit.`:"3 étapes, environ 3 minutes. Prix HTVA."}</p></div>
    <div class="steps"><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progression"><i style="width:${pct}%"></i></div>
      <ol>${["step1","step2","step3"].map((k,i)=>`<li${i+1===s?' aria-current="step"':""}${i+1<s?' class="past"':""}>${i+1}. ${t(k)}</li>`).join("")}</ol></div>
    <div class="pub-grid">
      <form id="pubForm" class="card" novalidate>${body}${nav}</form>
      <div class="preview-wrap"><span class="eyebrow">${t("preview")}</span><ul class="jobs" id="pubPreview">${jobCard(previewJob())}</ul>
        <p class="note">Les candidats voient votre annonce comme ceci dans la liste.</p></div>
    </div></div>`;
}
function updatePreview(){const p=$("#pubPreview"); if(p){p.innerHTML=jobCard(previewJob()); p.querySelector("a").removeAttribute("href");}
  const tt=$("#totals"); if(tt){tt.innerHTML=totalsHtml(); const pb=$("#payBtn"); if(pb&&!pub.paying) pb.textContent=payLabel();
    const sf=$("#shiftFields"); if(sf) sf.hidden=pub.plan!=="extra"; const gn=$("#guarNote"); if(gn) gn.hidden=pub.plan==="extra";
    const pm=$("#payMethod"); if(pm) pm.hidden=!(pubTotal().ttc>0);
    const ch=$("#codeHint"); if(ch){ch.textContent=codeOk()?"✓ Code appliqué : annonce offerte (hors Shortlist).":"Offre de lancement : gratuit 3 mois pour les 50 premiers établissements."; ch.style.color=codeOk()?"var(--sage)":""; ch.style.fontWeight=codeOk()?"700":"";}}}
function resetPub(){Object.assign(pub,{step:1,title:"",pay:"",desc:"",urgent:"",done:null,interview:false,lastItw:false,plan:"boost",shiftDate:"",shiftTime:""});}
function bindPublish(){
  const again=$("#pubAgain"); if(again){again.onclick=()=>{resetPub();render();window.scrollTo(0,0);};return;}
  const form=$("#pubForm"); updatePreview();
  form.addEventListener("input",e=>{const el=e.target;
    if(el.dataset.k) pub[el.dataset.k]= el.type==="checkbox"?el.checked:el.value;
    if(el.name==="p-contract") pub.contract=el.value; if(el.name==="p-schedule") pub.schedule=el.value;
    if(el.name==="p-urgent") pub.urgent=el.value; if(el.name==="p-plan") pub.plan=el.value; if(el.name==="p-method") pub.method=el.value;
    const errFld={"p-code":"f-code","p-sdate":"f-sdate","p-stime":"f-stime","p-title":"f-title","p-company":"f-company","p-phone":"f-pphone","p-email":"f-pemail"}[el.id]; if(errFld) setErr(errFld,"");
    updatePreview();});
  const prev=$("#prevStep"); if(prev) prev.onclick=()=>{pub.step--;render();window.scrollTo(0,0);};
  form.addEventListener("submit",e=>{e.preventDefault();
    if(pub.step===1){ setErr("f-title",pub.title.trim()?"":"Indiquez l'intitulé du poste."); if(!pub.title.trim()){$("#p-title").focus();return;} }
    if(pub.step===2){ const okC=!!pub.company.trim(), okP=phoneOk(pub.phone), okE=emailOk(pub.email.trim());
      setErr("f-company",okC?"":"Indiquez le nom de l'établissement."); setErr("f-pphone",okP?"":"Indiquez un numéro valide pour être rappelé, par ex. +32 2 123 45 67.");
      setErr("f-pemail",okE?"":"Adresse email invalide (ex. contact@brasserie.be).");
      if(!okC||!okP||!okE){(!okC?$("#p-company"):!okP?$("#p-phone"):$("#p-email")).focus();return;} }
    if(pub.step<3){pub.step++;render();window.scrollTo(0,0);return;}
    if(pub.paying) return;
    const x=pub.plan==="extra", okD=!x||(!!pub.shiftDate&&pub.shiftDate>=todayISO()), okT=!x||!!pub.shiftTime.trim(), okK=!pub.code.trim()||codeOk();
    setErr("f-sdate",okD?"":(pub.shiftDate?"La date du shift est déjà passée.":"Indiquez la date du shift."));
    setErr("f-stime",okT?"":"Indiquez l'horaire du shift, par ex. 18 h – 1 h.");
    setErr("f-code",okK?"":"Code inconnu. Vérifiez l'orthographe ou laissez le champ vide.");
    if(!okD||!okT||!okK){(!okD?$("#p-sdate"):!okT?$("#p-stime"):$("#p-code")).focus();return;}
    pub.paying=true; render();
    setTimeout(()=>{
      const pj=previewJob(), free=codeOk();
      const j=Object.assign(pj,{id:nextId++,at:Date.now(),mine:true,interview:pub.interview,plan:pub.plan,free,
        desc:pub.desc.trim()||`${pub.company} recrute : ${pub.title}.`,tasks:[],profile:[],phoneEmp:pub.phone});
      jobs.push(j); pub.paying=false; pub.done=j; pub.lastItw=pub.interview;
      toast(pubTotal().ttc>0?"Paiement accepté. Annonce publiée.":"Annonce publiée gratuitement.");
      render(); window.scrollTo(0,0);
    },1200);
  });
}

/* ---------- Pricing ---------- */
const FAQ=[["Combien de temps mon annonce reste-t-elle en ligne ?","30 jours pour l'Annonce et l'Annonce Boost (épinglée en tête de liste les 7 premiers jours). L'Extra urgent 72 h expire automatiquement après 72 h."],
 ["Combien coûte une annonce ?","Annonce 69 € HTVA, Annonce Boost 99 € HTVA, Extra urgent 72 h 29 € HTVA. Option Shortlist : +290 € HTVA. TVA 21 % en sus."],
 ["Qu'est-ce que l'Extra urgent 72 h ?","Pour remplacer quelqu'un ce soir ou ce week-end : indiquez la date et l'horaire du shift, l'annonce porte le badge Urgent et disparaît après 72 h. Les candidats la trouvent avec le filtre « Extra 72 h »."],
 ["Quelle est la Garantie "+BRAND+" ?","Moins de 5 candidatures en 7 jours ? Votre annonce (Annonce ou Annonce Boost) est prolongée gratuitement de 30 jours, sans démarche de votre part."],
 ["Comment fonctionne l'option Shortlist ?",`${ITW_TXT}, avec un compte rendu pour chacun. ${ITW} € HTVA par annonce. ${REG_NOTE}`],
 ["Comment profiter de l'offre de lancement ?",`Gratuit 3 mois pour les 50 premiers établissements : saisissez le code ${LAUNCH_CODE} à l'étape 3 de la publication. L'annonce est offerte, seule l'option Shortlist reste payante.`],
 ["Les candidats doivent-ils créer un compte ?","Non. Ils postulent en 30 secondes avec prénom, téléphone, statut et commune, ou directement via WhatsApp. C'est gratuit pour eux."],
 ["Puis-je publier un flexi-job ou un job étudiant ?","Oui. Choisissez Flexi-job, Étudiant ou Extra comme type de contrat. Les candidats peuvent filtrer sur ces statuts."],
 ["Recevrai-je une facture ?","Oui, une facture conforme avec numéro de TVA (21 %) est envoyée par email après chaque paiement Bancontact ou carte. Les prix sont indiqués HTVA."]];
if(FREE){
  const ans={"Combien coûte une annonce ?":`Rien pendant le lancement : la publication est gratuite ${FREE_LABEL}. Ensuite, vous achèterez des packs de crédits, utilisables quand vous en avez besoin.`,
    "Comment profiter de l'offre de lancement ?":`Rien à faire : créez votre compte employeur et publiez. C'est gratuit ${FREE_LABEL}.`,
    "Recevrai-je une facture ?":"Pendant le lancement, rien n'est facturé. Les packs de crédits seront facturés avec TVA (21 %)."};
  for(let i=FAQ.length-1;i>=0;i--){ if(FAQ[i][0]==="Comment fonctionne l'option Shortlist ?") FAQ.splice(i,1); else if(ans[FAQ[i][0]]) FAQ[i][1]=ans[FAQ[i][0]]; }
  FAQ.splice(2,0,["Que se passe-t-il après le lancement ?","Vous achetez un pack de crédits (par exemple 10 crédits) et vous l'utilisez au besoin : 1 crédit = 1 annonce classique, les formules mises en avant coûtent plus de crédits. Vos annonces déjà publiées restent en ligne jusqu'à leur fin."],
    ["Pourquoi faut-il un compte employeur ?","Pour garantir des offres réelles : chaque établissement a son compte et les annonces sont vérifiées avant publication. Les candidats, eux, postulent sans compte."]);
}
const CONTACT = (subj) => `mailto:contact@horecrew.be?subject=${encodeURIComponent(subj)}`;
function viewPricing(){
  const card=(k,hot,extra)=>{const p=PLANS[k];return `<div class="pcard${hot?" hot":""}">${hot?'<span class="flag">Le plus choisi</span>':""}<h3>${p.name}</h3>
    <div class="amount">${FREE?`0 € <small>au lieu de ${p.price} € HTVA</small>`:`${p.price} € <small>HTVA</small>`}</div><ul>${extra.map(x=>`<li>${x}</li>`).join("")}</ul>
    <a class="btn ${hot?"btn-primary":"btn-ghost"} btn-block" href="#publier" data-plan="${k}">${FREE?"Publier gratuitement":t("choose")}</a></div>`;};
  return `<div class="wrap page">
    <div class="launch" role="note">${FREE?`<b>Lancement :</b> publier une annonce est <b>gratuit ${FREE_LABEL}</b>. Il suffit de créer votre compte employeur.`:`<b>Offre de lancement :</b> gratuit 3 mois pour les 50 premiers établissements. Code <b>${LAUNCH_CODE}</b> à l'étape 3.`}</div>
    <div class="price-head"><span class="eyebrow">${t("nav_pricing")}</span><h1>${t("pricing_t")}</h1><p style="color:var(--ink-2)">${FREE?"Pendant le lancement, toutes les annonces sont gratuites. Ensuite : des packs de crédits, utilisables quand vous en avez besoin. Candidatures illimitées, sans commission à l'embauche.":"Vous payez à l'annonce. Candidatures illimitées, sans commission à l'embauche. Prix HTVA, TVA 21 % en sus."}</p></div>
    <div class="price-grid">
      ${card("essentiel",false,["30 jours en ligne","Candidatures illimitées","Contact par téléphone et WhatsApp","Garantie "+BRAND+" incluse"])}
      ${card("boost",true,["30 jours en ligne","7 jours en tête de liste","Badge Urgent","Alerte WhatsApp aux candidats"])}
      ${card("extra",false,["Pour un shift ce soir / ce week-end","Date et horaire du shift","Badge Urgent","Expire automatiquement après 72 h"])}
    </div>
    <div class="guarantee" role="note"><b>Garantie ${BRAND}</b><span>Moins de 5 candidatures en 7 jours ? Votre annonce est prolongée gratuitement de 30 jours.</span></div>
    ${FREE?"":`<section class="service" aria-labelledby="svcT"><div style="display:grid;gap:10px"><span class="eyebrow" style="color:inherit;opacity:.7">Option Shortlist</span>
      <h2 id="svcT">Pas le temps de trier ? On interviewe pour vous.</h2>
      <p style="opacity:.9">${ITW_TXT}.</p>
      <p style="font-size:.78rem;opacity:.75">${REG_NOTE}</p></div>
      <div style="display:grid;gap:12px"><div class="amount">+${ITW} € <small style="color:var(--bg);opacity:.75">HTVA par annonce</small></div><a class="btn" href="#publier" data-itw="1">Ajouter à mon annonce</a></div></section>`}
    ${FREE?`<div class="soon"><span><b>Après le lancement : les packs de crédits.</b> Achetez un pack (par ex. 10 crédits) et utilisez-le au besoin : 1 crédit = 1 annonce classique.</span><a class="btn btn-ghost btn-sm" href="${CONTACT("Packs de crédits "+BRAND)}">Être prévenu</a></div>`:`<div class="soon"><span><b>Bientôt :</b> abonnement illimité pour groupes & chaînes.</span><a class="btn btn-ghost btn-sm" href="${CONTACT("Abonnement groupes & chaînes "+BRAND)}">Nous contacter</a></div>`}
    <section class="faq" aria-labelledby="faqT"><h2 id="faqT" style="font-size:1.5rem;margin-bottom:6px">${t("faq")}</h2>
      ${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>
    <section class="card" aria-label="Informations légales" style="display:grid;gap:8px;font-size:.9rem;color:var(--ink-2)"><h2 style="font-size:1.1rem;color:var(--ink)">Mentions légales & RGPD</h2>
      <p>${BRAND} (démo) · Rue fictive 1, 1000 Bruxelles · TVA BE 0000.000.000. ${REG_NOTE} Les données des candidats sont transmises uniquement à l'employeur concerné et supprimées après 6 mois. Droit d'accès et d'effacement : privacy@horecrew.be (démo).</p></section>
  </div>`;
}
function bindPricing(){document.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{pub.plan=a.dataset.plan;pub.done=null;pub.step=1;}));
  const i=document.querySelector("[data-itw]"); if(i) i.addEventListener("click",()=>{pub.interview=true;pub.done=null;pub.step=1;});}

/* ---------- Employer ---------- */
const itwAsked=new Set(), revealed=new Set();
function viewEmployer(){
  const mine=jobs.filter(j=>j.mine).sort((a,b)=>b.at-a.at);
  const apps=applications.filter(a=>mine.some(j=>j.id===a.jobId));
  const fresh=apps.filter(a=>a.fresh).length;
  return `<div class="wrap page">
    <div style="display:grid;gap:6px"><span class="eyebrow">Espace employeur · démo</span><h1 style="font-size:clamp(1.8rem,6vw,2.4rem)">${t("my_title")}</h1><p style="color:var(--ink-2)">Compte démo : Brasserie Le Tram 92 et Le Comptoir de la Batte.</p></div>
    <div class="stats"><div class="stat"><b>${mine.length}</b><span>Annonces actives</span></div><div class="stat"><b>${apps.length}</b><span>Candidatures</span></div><div class="stat"><b>${fresh}</b><span>Nouvelles</span></div></div>
    <div class="emp-grid" style="display:grid;gap:12px">${mine.map(j=>{const n=applications.filter(a=>a.jobId===j.id).length;return `<div class="myjob" data-testid="myjob">
      <div class="myjob-head"><div style="min-width:0"><h3>${esc(j.title)}</h3><p style="color:var(--ink-2);font-size:.9rem">${esc(j.company)} · ${esc(j.city)} · ${ago(j.at)}</p></div>
      <span class="count-pill">${n}<small>${t("candidates")}</small></span></div>
      <div class="meta" style="margin:0">${badges(j)}${j.interview?'<span class="tag b-house">Présélection incluse</span>':""}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary btn-sm" href="#candidats-${j.id}">Voir les candidats</a><a class="btn btn-ghost btn-sm" href="#offre-${j.id}">Voir l'annonce</a></div></div>`;}).join("")}</div>
    <p class="note">Démo : postulez à « Chef de partie » (Bruxelles) ou à une annonce que vous publiez. La candidature apparaît ici aussitôt.</p>
    <a class="btn btn-primary" href="#publier" style="justify-self:start">${t("cta_post")}</a>
  </div>`;
}
function viewCandidates(j){
  if(!j||!j.mine) return viewEmployer();
  const list=applications.filter(a=>a.jobId===j.id).sort((a,b)=>b.at-a.at);
  return `<div class="wrap page">
    <a class="back" href="#employeur">${ICON.back} ${t("my_title")}</a>
    <div style="display:grid;gap:6px"><span class="eyebrow">${esc(j.company)} · ${esc(j.city)}</span><h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${esc(j.title)}</h1><p style="color:var(--ink-2)">${list.length} ${t("candidates")}</p></div>
    ${(j.interview||itwAsked.has(String(j.id)))?`<p class="inline-confirm" role="status">Shortlist activée : notre recruteur interviewe les candidats et vous présente les 3 meilleurs en 7 jours.${j.interview?"":` +${ITW} € HTVA sur votre prochaine facture.`}</p>`
      :FREE?"":`<div class="addon" style="display:grid;gap:10px"><p><b>Pas le temps d'appeler tout le monde ?</b> Option Shortlist : ${ITW_TXT.charAt(0).toLowerCase()+ITW_TXT.slice(1)}.</p><button type="button" class="btn btn-ghost btn-sm" style="justify-self:start" data-itw-ask="${j.id}">${t("ask_itw")} (+${ITW} € HTVA)</button></div>`}
    ${list.length?`<div class="cand-list" style="display:grid;gap:12px">${list.map((a,i)=>{const key=j.id+"-"+a.at;return `<div class="cand${a.fresh?" fresh":""}" data-testid="cand">
      <div class="cand-head"><span class="avatar" aria-hidden="true">${initials(a.name)}</span><div style="min-width:0;flex:1"><h3 style="font-size:1.1rem">${esc(a.name)} ${a.fresh?'<span class="tag b-house">Nouveau</span>':""}</h3>
        <p style="font-size:.88rem;color:var(--ink-2)"><b>${esc(a.statut||"–")}</b> · ${esc(a.commune||"–")} · ${esc(a.exp)} · ${esc(a.avail)} · ${(a.langs||[]).map(esc).join(" / ")||"–"}${a.cv?" · CV : "+esc(a.cv):""}</p></div>
        <span style="font-size:.8rem;color:var(--muted);flex:none">${ago(a.at)}</span></div>
      <p>Tél. <span class="phone">${esc(a.phone)}</span>${a.email?` · <span class="phone">${esc(a.email)}</span>`:""}</p>
      <div class="cand-actions">
        <a class="btn btn-ghost btn-sm" href="tel:${esc(a.phone.replace(/[^+0-9]/g,""))}">${t("call")}</a>
        <a class="btn btn-wa btn-sm" href="https://wa.me/${esc(a.phone.replace(/[^0-9]/g,""))}?text=${encodeURIComponent("Bonjour "+a.name+", merci pour votre candidature « "+j.title+" ». Êtes-vous disponible pour un essai ?")}" target="_blank" rel="noopener">${t("whatsapp")}</a>
      </div></div>`;}).join("")}</div>`
      :`<div class="empty"><p>Pas encore de candidature. Les candidats postulent souvent dans les 24 h.</p><a class="btn btn-ghost" href="#offre-${j.id}">Voir l'annonce</a></div>`}
  </div>`;
}
function bindCandidates(j){document.querySelectorAll("[data-itw-ask]").forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.itwAsk;
  if(b.dataset.armed){itwAsked.add(k);render();toast("Shortlist demandée");return;}
  b.dataset.armed="1";b.textContent=`Confirmer : ${ITW} € HTVA`;b.classList.remove("btn-ghost");b.classList.add("btn-primary");}));}

/* ---------- SEO : schema.org JobPosting (Google for Jobs) ---------- */
const EMP_TYPE = {"CDI":"FULL_TIME","CDD":"TEMPORARY","Flexi-job":"PART_TIME","Étudiant":"PART_TIME","Extra":"PER_DIEM"};
function salaryLd(j){const nums=(String(j.pay).match(/\d[\d\s\u202f.]*(?:,\d+)?/g)||[]).map(x=>parseFloat(x.replace(/[\s\u202f.]/g,"").replace(",","."))).filter(n=>n>0);
  if(!nums.length) return undefined; const unit=/heure/.test(j.unit)?"HOUR":"MONTH";
  return {"@type":"MonetaryAmount",currency:"EUR",value:{"@type":"QuantitativeValue",...(nums.length>1?{minValue:nums[0],maxValue:nums[1]}:{value:nums[0]}),unitText:unit}};}
function setJobLd(j){const old=document.getElementById("jobLd"); if(old) old.remove(); if(!j||!isLive(j)) return;
  const ld={"@context":"https://schema.org/","@type":"JobPosting",title:j.title,
    description:`<p>${esc(j.desc)}</p>`+(j.tasks&&j.tasks.length?`<ul>${j.tasks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""),
    identifier:{"@type":"PropertyValue",name:BRAND,value:String(j.id)},
    datePosted:new Date(j.at).toISOString(),validThrough:new Date(expiresAt(j)).toISOString(),
    employmentType:EMP_TYPE[j.contract]||"OTHER",industry:"Horeca",directApply:true,
    hiringOrganization:{"@type":"Organization",name:j.company},
    jobLocation:{"@type":"Place",address:{"@type":"PostalAddress",addressLocality:j.city,addressRegion:PROV[j.city]||"",addressCountry:"BE"}}};
  const sal=salaryLd(j); if(sal) ld.baseSalary=sal;
  const el=document.createElement("script"); el.type="application/ld+json"; el.id="jobLd"; el.textContent=JSON.stringify(ld);
  (document.head||document.body).appendChild(el);}

/* ---------- Router ---------- */
function route(){
  const h=(location.hash||"#offres").slice(1);
  let m;
  if((m=h.match(/^offre-(\d+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"offres",html:viewDetail(j),bind:()=>setJobLd(j)};}
  if((m=h.match(/^postuler-(\d+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"offres",html:viewApply(j),bind:()=>bindApply(j)};}
  if((m=h.match(/^candidats-(\d+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"employeur",html:viewCandidates(j),bind:()=>bindCandidates(j)};}
  if(h==="publier") return {nav:"publier",html:viewPublish(),bind:bindPublish};
  if(h==="tarifs") return {nav:"tarifs",html:viewPricing(),bind:bindPricing};
  if(h==="employeur") return {nav:"employeur",html:viewEmployer()};
  return {nav:"offres",html:viewHome(),bind:bindHome};
}
let lastHash=null;
function render(){
  const r=route();
  const ld=document.getElementById("jobLd"); if(ld) ld.remove();
  $("#app").innerHTML=r.html;
  if(r.bind) r.bind();
  document.querySelectorAll("[data-nav]").forEach(a=>a.toggleAttribute("aria-current",false));
  document.querySelectorAll(`[data-nav="${r.nav}"]`).forEach(a=>a.setAttribute("aria-current","page"));
  applyStatic();
}
function applyStatic(){
  document.documentElement.lang=LANG==="nl"?"nl-BE":"fr-BE";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-brand]").forEach(el=>el.textContent=BRAND);
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  document.title=BRAND+" · Jobs Horeca";
}
window.addEventListener("hashchange",()=>{$("#toast").hidden=true; if(pub.done && location.hash!=="#publier") resetPub(); render(); if(location.hash!==lastHash){window.scrollTo(0,0);} lastHash=location.hash; const m=$("#app"); if(m) m.focus({preventScroll:true});});
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{LANG=b.dataset.lang;try{localStorage.setItem("horecrew_lang",LANG);}catch(e){} render();}));
render();
