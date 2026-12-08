/* Fonctionnement du site — normalement pas besoin d'y toucher */

const app = document.getElementById("app");
const nav = document.getElementById("nav");

/* ---------- Langue : anglais, français, portugais ou espagnol (textes dans traductions.js) ---------- */
let langue = localStorage.getItem("langue");
if (!TEXTES[langue]) {
  const nav0 = (navigator.language || "en").slice(0, 2);   // première visite : langue du navigateur si on l'a
  langue = TEXTES[nav0] ? nav0 : "en";
}
const T = () => TEXTES[langue];
function changerLangue(l) {
  if (!TEXTES[l]) return;
  langue = l;
  localStorage.setItem("langue", l);
  appliquerLangue();
  majPanier();
  router();
}

const footerExtra = document.createElement("div");
footerExtra.className = "footer-extra";
document.querySelector(".footer").appendChild(footerExtra);

/* Une photo peut être écrite "images/x.jpg" ou { src: "images/x.jpg", titre: "Mon titre" } */
SITE.series.forEach(s => s.photos = s.photos.map(p => typeof p === "string" ? { src: p, titre: "" } : p));

nav.innerHTML =
  `<div class="dropdown" id="dropdown">
     <button class="dd-btn" id="ddBtn" aria-expanded="false"></button>
     <div class="dd-menu">${SITE.series.map(s => `<a href="#/serie/${s.id}">${s.titre}</a>`).join("")}</div>
   </div>` +
  `<a href="#/shop" id="navShop"></a><a href="#/about" id="navAbout"></a><a href="#/contact" id="navContact"></a>` +
  `<div class="dropdown dd-langue" id="ddLangue">
     <button class="dd-btn" id="langBtn" aria-expanded="false"></button>
     <div class="dd-menu">${Object.entries(LANGUES).map(([code, nom]) =>
       `<button type="button" class="langue-choix" data-langue="${code}" lang="${code}"><b>${code.toUpperCase()}</b> ${nom}</button>`).join("")}</div>
   </div>`;

const dropdown = document.getElementById("dropdown");
const ddBtn = document.getElementById("ddBtn");
const ddLangue = document.getElementById("ddLangue");
const langBtn = document.getElementById("langBtn");
function menuTravaux(ouvert) {
  dropdown.classList.toggle("open", ouvert);
  ddBtn.setAttribute("aria-expanded", ouvert);
}
function menuLangue(ouvert) {
  ddLangue.classList.toggle("open", ouvert);
  langBtn.setAttribute("aria-expanded", ouvert);
}
ddBtn.onclick = e => { e.stopPropagation(); menuLangue(false); menuTravaux(!dropdown.classList.contains("open")); };
langBtn.onclick = e => { e.stopPropagation(); menuTravaux(false); menuLangue(!ddLangue.classList.contains("open")); };
ddLangue.querySelectorAll(".langue-choix").forEach(b => b.onclick = () => { menuLangue(false); changerLangue(b.dataset.langue); });
document.addEventListener("click", e => {
  if (!dropdown.contains(e.target)) menuTravaux(false);
  if (!ddLangue.contains(e.target)) menuLangue(false);
});

/* Met à jour tous les textes fixes du site dans la langue choisie */
function appliquerLangue() {
  const t = T();
  document.documentElement.lang = langue;
  document.title = `${SITE.nom} — ${t.metier}`;
  document.getElementById("logo").innerHTML = `${SITE.nom}<small>${t.metier}</small>`;
  document.getElementById("footerText").innerHTML = `© ${new Date().getFullYear()} ${SITE.nom}. ${t.droits} · <a class="lien-legal" href="#/mentions-legales">${t.legalLien}</a>`;
  ddBtn.textContent = t.work;
  document.getElementById("navShop").innerHTML = `${t.shop}<b class="panier-nb" hidden></b>`;
  document.getElementById("navAbout").textContent = t.about;
  document.getElementById("navContact").textContent = t.contact;
  document.getElementById("menuBtn").textContent = t.menu;
  langBtn.textContent = langue.toUpperCase();
  langBtn.setAttribute("aria-label", `${t.langue} : ${LANGUES[langue]}`);
  ddLangue.querySelectorAll(".langue-choix").forEach(b => b.classList.toggle("active", b.dataset.langue === langue));
}
appliquerLangue();

document.getElementById("menuBtn").onclick = () => nav.classList.toggle("open");

function fadeIn(root) {
  root.querySelectorAll("img").forEach(img => {
    const pret = () => {
      img.classList.add("loaded");
      // photos côte à côte : largeur proportionnelle au format → même hauteur pour les deux
      const fig = img.closest(".row-2 figure");
      if (fig && img.naturalHeight) fig.style.flex = `${img.naturalWidth / img.naturalHeight} 1 0`;
      // ordinateur : la paire entière tient dans la hauteur de l'écran (on note la somme des formats)
      const paire = img.closest(".row-2");
      if (paire) {
        const imgs = [...paire.querySelectorAll("img")];
        if (imgs.every(i => i.naturalHeight)) paire.style.setProperty("--ratio", imgs.reduce((t, i) => t + i.naturalWidth / i.naturalHeight, 0));
      }
      // photo seule en grand : on note son format pour l'afficher le plus grand possible
      const seule = img.closest(".row-1:not(.row-gauche):not(.row-droite) figure");
      if (seule && img.naturalHeight) seule.classList.add(img.naturalWidth >= img.naturalHeight ? "paysage" : "portrait");
      // jamais plus grande que sa vraie résolution : une petite photo ne sera pas étirée (donc pas floue)
      // carte postale : format A5 en hauteur ou en largeur selon la photo
      const papier = img.closest(".carte-papier");
      if (papier && img.naturalHeight) papier.classList.toggle("portrait", img.naturalHeight > img.naturalWidth);
      if (seule && img.naturalWidth) img.style.maxWidth = `min(${img.naturalWidth}px, calc(100vw - 40px))`;
    };
    if (img.complete) pret();
    else img.onload = pret;
  });
}

/* ---------- Pages ---------- */
function pageAccueil() {
  app.innerHTML = `<div class="series-list">${SITE.series.filter(s => s.photos.length).map(s => `
    <a class="series-card" href="#/serie/${s.id}">
      <div class="cover"><img src="${s.couverture || s.photos[0].src}" alt="${s.titre}" loading="lazy"></div>
      <div class="meta"><span>${s.titre}</span><span>${s.annee}</span></div>
    </a>`).join("")}</div>`;
}

function pageSerie(id) {
  const i = SITE.series.findIndex(s => s.id === id);
  if (i < 0) return pageAccueil();
  const s = SITE.series[i];
  const prev = SITE.series[(i - 1 + SITE.series.length) % SITE.series.length];
  const next = SITE.series[(i + 1) % SITE.series.length];

  const fig = (p, n) =>
    `<figure><img src="${p.src}" alt="${p.titre || s.titre + " " + (n + 1)}" loading="lazy" data-index="${n}">${
      p.titre ? `<figcaption>${p.titre}</figcaption>` : ""}</figure>`;

  /* disposition : nombre de photos par rangée, ex. [1, 2, 2, 1] (1 = seule en grand, 2 = côte à côte) */
  let galerie;
  if (s.disposition) {
    let n = 0;
    const rangees = [];
    for (const r of s.disposition) {
      // 1, 2, ou "gauche" / "droite" (une photo moyenne décalée)
      const nb = typeof r === "number" ? r : 1;
      const cls = typeof r === "number" ? `row-${r}` : `row-1 row-${r}`;
      const groupe = s.photos.slice(n, n + nb).map((p, k) => fig(p, n + k)).join("");
      if (groupe) rangees.push(`<div class="row ${cls}">${groupe}</div>`);
      n += nb;
    }
    // photos en trop (si la disposition est trop courte) : seules en grand
    for (; n < s.photos.length; n++) rangees.push(`<div class="row row-1">${fig(s.photos[n], n)}</div>`);
    galerie = `<div class="rows">${rangees.join("")}</div>`;
  } else {
    galerie = `<div class="gallery">${s.photos.map(fig).join("")}</div>`;
  }

  app.innerHTML = `
    <div class="series-head"><h1>${s.titre} — ${s.annee}</h1><p>${(T().series[s.id] ?? s.description).replace("{ecouter}", T().ecouter)}</p></div>
    ${s.texte ? `<div class="series-text">${s.texte}</div>` : ""}
    ${galerie}
    <div class="series-nav">
      <a href="#/serie/${prev.id}">← ${prev.titre}</a>
      <a href="#/serie/${next.id}">${next.titre} →</a>
    </div>`;

  app.querySelectorAll(".gallery img, .rows img").forEach(img =>
    img.onclick = () => ouvrir(s.photos, +img.dataset.index));
  justifierSerie(s);
}

function pageAbout() {
  app.innerHTML = `<div class="about-page">
    <div class="about">
      ${SITE.photoAbout ? `<div class="timbre"><img src="${SITE.photoAbout}" alt="${SITE.nom}"></div>` : ""}
      <div class="text-page about-text">${T().aboutTexte}</div>
    </div>
  </div>`;
  animerKitsch(app.querySelector(".kitsch"));
  // Bouton Instagram carré rose pâle : tout en bas à droite de la page, dans le pied de page
  footerExtra.innerHTML = `<div class="boutons">
    <a class="btn-mail" href="#/contact" data-ecrire aria-label="${T().ecrireTitre}" title="${T().ecrireTitre}">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5.5" width="18" height="13" rx="2"/>
        <path d="M3.5 7l8.5 6.5L20.5 7"/>
      </svg>
    </a>
    ${SITE.instagram ? `<a class="btn-insta" href="${SITE.instagram}" target="_blank" rel="noopener"
       aria-label="Instagram" title="Instagram">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4.2"/>
        <circle cx="17.3" cy="6.7" r="1.1" class="point"/>
      </svg>
    </a>` : ""}
  </div>`;
}

/* Petit oiseau rose (mouette en vol, ailes levées) dessiné en SVG */
function oiseau(taille) {
  return `<svg class="oiseau ${taille}" viewBox="0 0 40 30">
    <path d="M17 18 L11 1.5 L15.5 2.5 L23.5 16.5 Z"/>            <!-- aile levée -->
    <path d="M19.5 17.5 L9 7 L13 7.5 L23 16 Z" opacity=".75"/>  <!-- aile arrière -->
    <ellipse cx="20" cy="19.5" rx="10" ry="4"/>                <!-- corps -->
    <circle cx="30" cy="17.5" r="3"/>                          <!-- tête -->
    <path d="M32.6 17 L36.5 18.3 L32.6 19 Z"/>                 <!-- bec -->
    <path d="M10.5 19 L3.5 15.5 L4.5 22.5 Z"/>                 <!-- queue -->
    <path d="M22 22.5 L25 28" stroke-width="1.2" fill="none"/>  <!-- patte -->
  </svg>`;
}

function pageContact() {
  app.innerHTML = `<div class="text-page contact-page">
    <h1 class="contact-titre">${T().contactTitre}<span class="ponct">${T().contactPonct || "!<small>?</small>"}</span></h1>
    <div class="contact-encadre contact-intro">
      <p class="tape" aria-label="${T().contactIntro.replace(/"/g, "&quot;")}"><span class="tape-fantome" aria-hidden="true">${T().contactIntro}</span><span class="tape-ecrit" aria-hidden="true"><span class="tape-texte"></span><span class="tape-curseur"></span></span></p>
      <svg class="souris" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3 L5 19 L9.2 15.2 L12 21.5 L14.6 20.4 L11.9 14.2 L17.5 14.2 Z"/></svg>
    </div>
    <div class="contact-rangee">
    <div class="contact-encadre contact-me-carre">
      <div class="oiseaux" aria-hidden="true"><img class="sticker grand" src="images/contact/mouette.png" alt=""><img class="sticker petit" src="images/contact/mouette.png" alt=""></div>
      <div class="contact-me-ligne">
        <a class="contact-me" href="#/contact" data-ecrire>${T().contactMe}</a>
        <a class="contact-me-email" href="#/contact" data-ecrire>${T().ecrireMessage}</a>
      </div>
      <img class="contact-me-photo" src="images/contact/contact-me.jpg" alt="">
    </div>
    <a class="insta-colonne" href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
      <div class="insta-carre">
        <img class="insta-icone" src="images/contact/insta-carre.jpg" alt="">
      </div>
      <span class="insta-etiquette"><b>Instagram</b> : @${SITE.instagram.replace(/\/$/, "").split("/").pop()}</span>
    </a>
    </div>
  </div>`;
  animerMachineAEcrire(app.querySelector(".contact-intro"));
  // Bouton cloche « Subscribe », tout en bas à droite de la page
  // (ouvre le formulaire de message ; plus tard : notifications du navigateur)
  footerExtra.innerHTML = `<div class="abonnement">
    <span class="abonnement-texte">${T().abonner}
      <svg class="abonnement-fleche" viewBox="0 0 40 26" aria-hidden="true">
        <!-- flèche fine et arrondie : part du mot et descend jusqu’à la cloche -->
        <path d="M2 9 C 16 -1, 33 1, 34 20"/>
        <path d="M31.4 19.5 L34 25.5 L36.6 19.5 Z" class="plein"/>
      </svg>
    </span>
    <a class="btn-cloche" href="#/contact" data-abonner aria-label="${T().abonner}" title="${T().abonner}">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/>
        <path d="M10 20.5a2 2 0 0 0 4 0"/>
      </svg>
    </a>
  </div>`;
}

/* Page Contact : une souris arrive et clique dans le cadre,
   puis le texte s’écrit lettre par lettre, comme à la machine à écrire */
let ecritureId = 0;
function animerMachineAEcrire(cadre) {
  const id = ++ecritureId;                       // annule une animation en cours si on change de page
  const texte = Array.from(cadre.querySelector(".tape-fantome").textContent);
  const zone = cadre.querySelector(".tape-texte");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { zone.textContent = texte.join(""); return; }
  cadre.classList.add("anime");                  // lance la souris (voir style.css)
  let n = 0;
  const lettre = () => {
    if (id !== ecritureId) return;
    zone.textContent = texte.slice(0, ++n).join("");
    if (n >= texte.length) return;
    const c = texte[n - 1];
    const pause = /[,.:!?]/.test(c) ? 260 : c === " " ? 70 : 38 + Math.random() * 45;
    setTimeout(lettre, pause);
  };
  setTimeout(() => { if (id === ecritureId) { cadre.classList.add("ecrit"); lettre(); } }, 1500);
}

/* Page About : une souris clique au bout de « kitsch coloré », le curseur texte
   sélectionne le mot, le supprime et le réécrit en jaune fluo pendant 5 secondes,
   puis recommence et le réécrit en noir */
let kitschId = 0;
function animerKitsch(mot) {
  if (!mot || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const id = ++kitschId;
  const lettres = Array.from(mot.textContent).map(c => {
    const l = document.createElement("span");
    l.className = "k-lettre"; l.textContent = c; return l;
  });
  mot.textContent = "";
  lettres.forEach(l => mot.append(l));
  const curseur = document.createElement("span");          // le petit trait de l'ordi
  curseur.className = "k-curseur"; curseur.setAttribute("aria-hidden", "true");
  const souris = document.createElement("span");           // la flèche de souris + l'onde du clic
  souris.className = "k-souris"; souris.setAttribute("aria-hidden", "true");
  souris.innerHTML = `<span class="k-onde"></span><svg viewBox="0 0 24 24"><path d="M5 3 L5 19 L9.2 15.2 L12 21.5 L14.6 20.4 L11.9 14.2 L17.5 14.2 Z"/></svg>`;
  mot.append(souris);

  const vivant = () => id === kitschId && mot.isConnected;   // on a quitté la page ? on s'arrête
  const attendre = ms => new Promise(r => setTimeout(r, ms));
  const placerCurseur = i => mot.insertBefore(curseur, lettres[i] || souris);

  async function cliquer() {
    const fin = lettres.filter(l => !l.classList.contains("supprime")).pop();
    souris.style.left = (fin ? fin.offsetLeft + fin.offsetWidth : 0) + "px";
    await souris.animate([
      { opacity: 0, transform: "translate(110px, 45px)" },
      { opacity: 1, transform: "translate(0, 0)", offset: .8 },
      { opacity: 1, transform: "translate(0, 0)" },
    ], { duration: 900, easing: "ease-out", fill: "forwards" }).finished;
    souris.querySelector("svg").animate([{ transform: "scale(1)" }, { transform: "scale(.75)" }, { transform: "scale(1)" }], { duration: 220 });
    souris.querySelector(".k-onde").animate([{ opacity: 1, transform: "scale(.3)" }, { opacity: 0, transform: "scale(1.8)" }], { duration: 500, easing: "ease-out" });
    await attendre(120);
    placerCurseur(lettres.length);
    curseur.classList.add("visible");
    await attendre(300);
    souris.animate([{ opacity: 1, transform: "translate(0, 0)" }, { opacity: 0, transform: "translate(6px, 8px)" }], { duration: 300, fill: "forwards" });
  }
  async function selectionnerEtSupprimer() {
    await attendre(350);
    for (let i = lettres.length - 1; i >= 0; i--) {        // sélection lettre par lettre, de la fin vers le début
      if (!vivant()) return;
      lettres[i].classList.add("choisi");
      placerCurseur(i);
      await attendre(50);
    }
    await attendre(500);
    lettres.forEach(l => { l.classList.remove("choisi"); l.classList.add("supprime"); });   // « supprimer »
    placerCurseur(0);
    await attendre(450);
  }
  async function ecrire(fluo) {
    mot.classList.add("frappe");                            // le trait ne clignote pas pendant la frappe
    let n = 0;
    for (let i = 0; i < lettres.length; i++) {
      if (!vivant()) return;
      lettres[i].style.color = fluo && lettres[i].textContent.trim() ? ["#ff1f9e", "#ff6a00"][n++ % 2] : "";   // rose fluo / orange fluo, une lettre sur deux
      lettres[i].classList.remove("supprime");
      placerCurseur(i + 1);
      await attendre(lettres[i].textContent === " " ? 120 : 60 + Math.random() * 50);
    }
    mot.classList.remove("frappe");
    await attendre(700);
    curseur.classList.remove("visible");
  }
  (async () => {
    await attendre(1000);
    for (const fluo of [true, false]) {                     // 1er tour : jaune fluo ; 2e tour : retour en noir
      if (!vivant()) return; await cliquer();
      if (!vivant()) return; await selectionnerEtSupprimer();
      if (!vivant()) return; await ecrire(fluo);
      if (fluo) await attendre(4300);                       // reste en jaune fluo 5 secondes en tout
    }
  })();
}

/* ---------- Boutique : cartes postales A5 et tirages, avec un panier ---------- */
const BOUTIQUE = Object.assign({ prix: 5, devise: "EUR", pasEnVente: [], seriesEnPremier: [], tirages: [] }, SITE.boutique);
const rangBoutique = s => { const i = BOUTIQUE.seriesEnPremier.indexOf(s.id); return i < 0 ? 999 : i; };
const enVente = p => !BOUTIQUE.pasEnVente.includes(p.src);
const oeuvres = SITE.series.flatMap(s => s.photos.map((p, i) => ({
  src: p.src, nom: p.titre || `${s.titre} · N° ${String(i + 1).padStart(2, "0")}`,
  court: p.titre || `N° ${String(i + 1).padStart(2, "0")}`,   // nom sous la carte (la série est déjà écrite au-dessus)
}))).filter(enVente);
const oeuvre = src => oeuvres.find(c => c.src === src);
const formatTirage = id => BOUTIQUE.tirages.find(f => f.id === id);
const prix = n => { const d = n % 1 ? 2 : 0;   // 60 € plutôt que 60,00 €
  return new Intl.NumberFormat(langue, { style: "currency", currency: BOUTIQUE.devise, minimumFractionDigits: d, maximumFractionDigits: d }).format(n); };
const ICONE_SAC = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.5H6.2z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>`;

// un article du panier s'écrit "carte||photo" ou "tirage|30x45|photo"
const cleCarte = src => `carte||${src}`;
const cleTirage = (format, src) => `tirage|${format}|${src}`;
function article(cle) {
  const [type, format, src] = cle.split("|");
  const o = oeuvre(src);
  if (!o) return null;
  if (type === "carte") return { o, prix: BOUTIQUE.prix, libelle: () => T().format };
  const f = formatTirage(format);
  return f ? { o, prix: f.prix, libelle: () => `${T().tirage} ${f.nom}` } : null;
}

// le panier est gardé dans le navigateur du visiteur (il le retrouve s'il revient)
let panier = {};
try { panier = JSON.parse(localStorage.getItem("panier")) || {}; } catch (e) {}
for (const k of Object.keys(panier)) {
  const q = panier[k];
  delete panier[k];
  const cle = k.includes("|") ? k : cleCarte(k);         // anciens paniers : cartes postales seulement
  if (article(cle) && q > 0) panier[cle] = (panier[cle] || 0) + q;
}
const nbArticles = () => Object.values(panier).reduce((a, b) => a + b, 0);
const totalPanier = () => Object.entries(panier).reduce((s, [k, q]) => s + q * article(k).prix, 0);
function changerQuantite(cle, d) {
  panier[cle] = (panier[cle] || 0) + d;
  if (panier[cle] <= 0) delete panier[cle];
  localStorage.setItem("panier", JSON.stringify(panier));
  majPanier();
}

// récapitulatif de la commande (envoyé avec le formulaire)
function texteCommande() {
  const t = T(), deuxPoints = langue === "fr" ? " : " : ": ";
  const lignes = Object.entries(panier).map(([k, q]) => {
    const a = article(k);
    return `${q} × ${a.o.nom} (${a.libelle()}) — ${prix(q * a.prix)}`;
  });
  return `${lignes.join("\n")}\n${t.total}${deuxPoints}${prix(totalPanier())}`;
}
function commander() {
  ouvrirFormulaire({
    titre: T().commandeVotre, sujet: "Commande", commande: texteCommande(), adresse: true,
    apresEnvoi: () => { panier = {}; localStorage.setItem("panier", "{}"); majPanier(); },   // commande envoyée : panier vidé
  });
}

// le panier s'ouvre sur le côté droit de l'écran
const tiroir = document.createElement("div");
tiroir.className = "panier";
document.body.append(tiroir);
function ouvrirPanier(ouvert) { tiroir.classList.toggle("open", ouvert); }
tiroir.addEventListener("click", e => {
  const b = e.target.closest("[data-fermer], [data-moins], [data-plus], [data-retirer], [data-commander]");
  if (!b) return;
  if ("commander" in b.dataset) return commander();
  if ("fermer" in b.dataset) ouvrirPanier(false);
  else if (b.dataset.moins) changerQuantite(b.dataset.moins, -1);
  else if (b.dataset.plus) changerQuantite(b.dataset.plus, 1);
  else if (b.dataset.retirer) changerQuantite(b.dataset.retirer, -panier[b.dataset.retirer]);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") ouvrirPanier(false); });

function majPanier() {
  const t = T(), nb = nbArticles(), lignes = Object.entries(panier);
  document.querySelectorAll(".panier-nb").forEach(e => { e.textContent = nb; e.hidden = !nb; });
  app.querySelectorAll(".carte-ajout").forEach(b => {
    const q = panier[b.dataset.cle];
    b.classList.toggle("dedans", !!q);
    b.textContent = q ? `✓ ${t.dansPanier} (${q})` : `+ ${t.ajouter}`;
  });
  tiroir.innerHTML = `<div class="panier-fond" data-fermer></div>
    <aside class="panier-boite" role="dialog" aria-label="${t.panier}">
      <div class="panier-tete"><h2>${t.panier} <span>(${nb})</span></h2>
        <button type="button" class="panier-fermer" data-fermer aria-label="${t.fermer}">×</button></div>
      ${lignes.length ? `<ul class="panier-liste">${lignes.map(([k, q]) => { const a = article(k); return `
        <li><img src="${a.o.src}" alt="">
          <div class="panier-info"><b>${a.o.nom}</b><small>${a.libelle()} · ${prix(a.prix)}</small>
            <div class="quantite"><button type="button" data-moins="${k}" aria-label="−">−</button><span>${q}</span><button type="button" data-plus="${k}" aria-label="+">+</button></div></div>
          <div class="panier-prix">${prix(q * a.prix)}<button type="button" class="retirer" data-retirer="${k}">${t.retirer}</button></div>
        </li>`; }).join("")}</ul>
      <div class="panier-pied">
        <div class="panier-total"><span>${t.total}</span><b>${prix(totalPanier())}</b></div>
        <button type="button" class="panier-commander" data-commander>${t.commander}</button>
        <p class="panier-note">${t.commandeNote}<br>${t.accepterCGV}</p>
      </div>` : `<p class="panier-vide">${t.panierVide}</p>`}
    </aside>`;
}

// mode = "tirages" pour les tirages, sinon cartes postales
function pageShop(mode) {
  const t = T(), tirages = mode === "tirages" && BOUTIQUE.tirages.length > 0;
  const prixMin = Math.min(...BOUTIQUE.tirages.map(f => f.prix));
  app.innerHTML = `<div class="shop-page ${tirages ? "mode-tirages" : "mode-cartes"}">
    <div class="shop-tete">
      <div class="shop-choix">
        <a href="#/shop" class="${tirages ? "" : "actif"}">${t.shopTitre}</a>
        ${BOUTIQUE.tirages.length ? `<a href="#/shop/tirages" class="${tirages ? "actif" : ""}">${t.tirages}</a>` : ""}
      </div>
      <button type="button" class="panier-btn">${ICONE_SAC}<span>${t.panier}</span><b class="panier-nb" hidden></b></button>
    </div>
    ${SITE.series.filter(s => s.photos.some(enVente)).sort((a, b) => rangBoutique(a) - rangBoutique(b)).map(s => `
    <section class="shop-serie"><h2>${s.titre}</h2>
      <div class="cartes">${s.photos.filter(enVente).map(p => `
        <figure class="carte">
          <div class="carte-papier${tirages ? " tirage-papier" : ""}"><img src="${p.src}" alt="${oeuvre(p.src).nom}" loading="lazy"></div>
          <figcaption><span class="carte-nom">${oeuvre(p.src).court}</span><span class="carte-prix">${tirages ? `${t.aPartirDe} ${prix(prixMin)}` : prix(BOUTIQUE.prix)}</span></figcaption>
          ${tirages ? `<select class="tirage-format" aria-label="${t.choisirFormat}">${BOUTIQUE.tirages.map(f =>
            `<option value="${f.id}">${f.nom} — ${prix(f.prix)}</option>`).join("")}</select>
          <p class="tirage-indispo" hidden>${t.carteSeulement}</p>` : ""}
          <button type="button" class="carte-ajout" data-cle="${tirages ? cleTirage(BOUTIQUE.tirages[0].id, p.src) : cleCarte(p.src)}"></button>
        </figure>`).join("")}</div>
    </section>`).join("")}
    ${tirages ? `<p class="shop-info">${t.tirageInfo}</p>` : ""}
  </div>`;
  app.querySelector(".panier-btn").onclick = () => ouvrirPanier(true);
  app.querySelectorAll(".carte").forEach(c => {
    const b = c.querySelector(".carte-ajout"), sel = c.querySelector(".tirage-format"), img = c.querySelector("img");
    b.onclick = () => {
      changerQuantite(b.dataset.cle, 1);
      b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    };
    if (!sel) return;
    const src = img.getAttribute("src");
    sel.onchange = () => { b.dataset.cle = cleTirage(sel.value, src); majPanier(); };
    // tirages : on ne propose que les formats que la définition de la photo permet
    const verifier = () => {
      const cote = Math.max(img.naturalWidth, img.naturalHeight);
      const possibles = [...sel.options].filter(o => !(o.disabled = cote < formatTirage(o.value).pixelsMin));
      if (!possibles.length) {
        sel.hidden = b.hidden = c.querySelector(".carte-prix").hidden = true;
        c.querySelector(".tirage-indispo").hidden = false;
      } else if (sel.selectedOptions[0].disabled) { sel.value = possibles[0].value; sel.onchange(); }
    };
    if (img.complete && img.naturalWidth) verifier(); else img.addEventListener("load", verifier);
  });
  majPanier();
}
majPanier();

/* ---------- Formulaire de message : remplace l'adresse email (envoyé grâce à Web3Forms) ----------
   Les messages arrivent directement par email (clé Web3Forms dans config.js). */
const fenetre = document.createElement("div");
fenetre.className = "fenetre";
document.body.append(fenetre);
function fermerFenetre() { fenetre.classList.remove("open"); }
fenetre.addEventListener("click", e => { if (e.target.closest("[data-fermer-fenetre]")) fermerFenetre(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") fermerFenetre(); });

// o = { titre, sujet, message (texte de départ), commande (récapitulatif), adresse (demander l'adresse), apresEnvoi }
function ouvrirFormulaire(o) {
  const t = T();
  ouvrirPanier(false);
  const croix = `<button type="button" class="panier-fermer" data-fermer-fenetre aria-label="${t.fermer}">×</button>`;
  fenetre.innerHTML = `<div class="fenetre-fond" data-fermer-fenetre></div>
    <form class="fenetre-boite">
      <div class="fenetre-tete"><h2>${o.titre}</h2>${croix}</div>
      ${o.commande ? `<pre class="fenetre-commande"></pre>` : ""}
      <label>${t.formNom}<input name="nom" required autocomplete="name"></label>
      <label>${t.formEmail}<input name="email" type="email" required autocomplete="email"></label>
      ${o.adresse ? `<label>${t.formAdresse}<textarea name="adresse" rows="3" required autocomplete="street-address"></textarea></label>` : ""}
      <label>${t.formMessage}<textarea name="message" rows="${o.adresse ? 2 : 5}"${o.adresse ? "" : " required"}></textarea></label>
      <p class="fenetre-piege" aria-hidden="true"><input name="bot-field" tabindex="-1" autocomplete="off"></p>
      <button type="submit" class="panier-commander">${t.formEnvoyer}</button>
      <p class="fenetre-retour" role="status"></p>
    </form>`;
  const f = fenetre.querySelector("form"), bouton = f.querySelector("[type=submit]"), retour = f.querySelector(".fenetre-retour");
  if (o.commande) f.querySelector(".fenetre-commande").textContent = o.commande;
  if (o.message) f.querySelector("[name=message]").value = o.message;
  f.onsubmit = async e => {
    e.preventDefault();
    bouton.disabled = true; bouton.textContent = t.formEnvoi; retour.textContent = "";
    const champs = Object.fromEntries(new FormData(f));
    try {
      if (champs["bot-field"]) throw new Error("robot");          // piège à robots rempli : on n'envoie rien
      if (!SITE.web3formsCle) throw new Error("clé manquante");
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsCle,
          subject: `${o.sujet} — site ${SITE.nom}`,
          from_name: champs.nom,
          nom: champs.nom, email: champs.email,
          ...(champs.adresse ? { adresse: champs.adresse } : {}),
          message: champs.message || "",
          ...(o.commande ? { commande: o.commande } : {}),
          botcheck: false,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || d.success === false) throw new Error(r.status);
      f.innerHTML = `<div class="fenetre-tete"><h2>${o.titre}</h2>${croix}</div><p class="fenetre-merci">${t.formMerci}</p>`;
      if (o.apresEnvoi) o.apresEnvoi();
    } catch (err) {
      bouton.disabled = false; bouton.textContent = t.formEnvoyer;
      retour.innerHTML = t.formErreur.replace("Instagram", `<a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>`);
    }
  };
  fenetre.classList.add("open");
  setTimeout(() => f.querySelector("[name=nom]").focus(), 50);
}
// liens « écrire un message » et cloche « S'abonner », partout sur le site
document.addEventListener("click", e => {
  const lien = e.target.closest("[data-ecrire], [data-abonner]");
  if (!lien) return;
  e.preventDefault();
  const t = T();
  if ("abonner" in lien.dataset) ouvrirFormulaire({ titre: t.abonner, sujet: "Abonnement", message: t.abonnerMessage });
  else ouvrirFormulaire({ titre: t.ecrireTitre, sujet: "Contact" });
});

/* Photos : pas de clic droit « Enregistrer l'image » ni de glisser-déposer (gêne la copie à la main) */
document.addEventListener("contextmenu", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });

/* Mentions légales, CGV et données personnelles (texte dans mentions-legales.js) */
function pageLegale() {
  app.innerHTML = `<div class="text-page legal-page">
    ${langue !== "fr" ? `<p class="legal-langue">${T().legalLangue}</p>` : ""}
    ${texteMentionsLegales()}
  </div>`;
  // le numéro n'apparaît qu'au clic, décodé à ce moment-là
  const b = app.querySelector(".legal-tel");
  if (b) b.onclick = () => {
    const n = atob(b.dataset.tel).split("").reverse().join("");
    const lisible = n.replace(/^\+33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "+33 $1 $2 $3 $4 $5");
    const lien = document.createElement("a");
    lien.href = "tel:" + n; lien.textContent = lisible;
    b.replaceWith(lien);
  };
}

/* ---------- Version ordinateur : rangées justifiées, comme sur les sites de photographes pro ----------
   - chaque rangée occupe toute la largeur de la page, et ses photos ont la même hauteur ;
   - les rangées ont des hauteurs proches, avec des espaces fins et réguliers ;
   - on part de la disposition choisie dans config.js : une rangée trop haute pour l'écran
     (portrait seul, deux portraits, grand paysage seul) est regroupée avec la suivante ;
   - si la série a un texte (le poème), il se place à côté de la première photo quand c'est un portrait.
   Sur téléphone, rien ne change : les photos restent l'une sous l'autre. */
const ORDINATEUR = 801;
const ESPACE_ORDI = 16;
function justifierSerie(serie) {
  const uneParUne = serie && serie.miseEnPage === "une-par-une";   // chaque photo seule, en grand, l'une sous l'autre
  const rows = app.querySelector(".rows");
  if (!rows || innerWidth < ORDINATEUR || typeof DIMENSIONS === "undefined") return;
  const W = rows.clientWidth, vh = innerHeight;
  const maxH = vh - 120, minH = vh * 0.4;
  const ratio = f => { const d = DIMENSIONS[f.querySelector("img").getAttribute("src")]; return d ? d[0] / d[1] : 1.5; };
  const somme = g => g.reduce((t, f) => t + ratio(f), 0);
  const hauteur = g => (W - ESPACE_ORDI * (g.length - 1)) / somme(g);

  // rangées choisies dans config.js, puis regroupement de celles qui dépassent la hauteur de l'écran
  const origine = [...rows.children].map(r => [...r.querySelectorAll(":scope > figure")]).filter(g => g.length);
  // poème à côté de la première photo, si c'est un portrait seul
  const texte = app.querySelector(".series-text");
  const premiere = !uneParUne && texte && origine[0] && origine[0].length === 1 && ratio(origine[0][0]) < 1 ? origine.shift()[0] : null;
  const groupes = [];
  if (uneParUne) origine.flat().forEach(f => groupes.push([f]));
  for (let i = 0; i < origine.length && !uneParUne; i++) {
    let g = origine[i];
    while (hauteur(g) > maxH && i + 1 < origine.length && hauteur(g.concat(origine[i + 1])) >= minH) g = g.concat(origine[++i]);
    groupes.push(g);
  }

  const preparer = f => {
    const img = f.querySelector("img"), d = DIMENSIONS[img.getAttribute("src")];
    f.removeAttribute("class"); f.style.cssText = ""; img.style.maxWidth = "";
    if (d) img.style.aspectRatio = `${d[0]} / ${d[1]}`;   // la place est réservée avant le chargement
    return f;
  };
  rows.classList.add("justifie");
  rows.textContent = "";

  if (premiere) {
    const f = preparer(premiere);
    const intro = document.createElement("div");
    const pleine = Math.round((maxH - 72) * ratio(f) + 72);   // + le cadre marron clair (36 px de chaque côté)
    // le poème entier collé à gauche ; la photo, aussi grande que l'écran le permet,
    // centrée dans l'espace blanc de droite
    const POEME = innerWidth <= 1300 ? 420 : 440;
    f.style.width = Math.min(pleine, W - POEME - 40) + "px";
    const zone = document.createElement("div");
    zone.className = "intro-zone-photo";
    zone.append(f);
    // à gauche : le titre de la série puis le poème ; à droite : la photo, en haut, à hauteur du titre
    const colonne = document.createElement("div");
    colonne.className = "intro-colonne";
    const tete = app.querySelector(".series-head");
    if (tete) colonne.append(tete);
    colonne.append(texte);
    intro.className = "intro-ordi intro-poeme";
    intro.append(colonne, zone);
    rows.append(intro);
  }

  for (const g of groupes) {
    const r = document.createElement("div");
    r.className = "rangee-ordi";
    const h = Math.min(hauteur(g), maxH);   // jamais plus haute que l'écran
    let largeur = Math.min(W, h * somme(g) + ESPACE_ORDI * (g.length - 1));
    if (uneParUne) {   // une photo seule : jamais agrandie au-delà de sa vraie taille (pas de flou)
      const d = DIMENSIONS[g[0].querySelector("img").getAttribute("src")];
      if (d) largeur = Math.min(largeur, d[0]);
    }
    r.style.width = Math.round(largeur) + "px";
    // ×100 : une photo seule prend bien toute la largeur de sa rangée
    g.forEach(f => { preparer(f).style.flex = `${ratio(f) * 100} 1 0`; r.append(f); });
    rows.append(r);
  }
}
// en changeant la taille de la fenêtre : on refait la mise en page sans revenir en haut
let delaiFenetre, largeurAvant = innerWidth;
addEventListener("resize", () => {
  clearTimeout(delaiFenetre);
  delaiFenetre = setTimeout(() => {
    if (Math.abs(innerWidth - largeurAvant) < 30 || !location.hash.startsWith("#/serie/")) return;
    largeurAvant = innerWidth;
    const y = scrollY;
    pageSerie(location.hash.split("/")[2]); fadeIn(app); scrollTo(0, y);
  }, 250);
});

/* ---------- Routeur ---------- */
function router() {
  const h = location.hash.replace(/^#/, "") || "/";
  footerExtra.innerHTML = "";
  // indique la série affichée (sert à donner un fond propre à une série dans style.css)
  document.body.dataset.serie = h.startsWith("/serie/") ? h.split("/")[2] : "";
  if (h.startsWith("/serie/")) pageSerie(h.split("/")[2]);
  else if (h === "/about") pageAbout();
  else if (h === "/contact") pageContact();
  else if (h === "/shop" || h === "/shop/tirages") pageShop(h.split("/")[2]);
  else if (h === "/mentions-legales") pageLegale();
  else pageAccueil();

  nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + h));
  ddBtn.classList.toggle("active", h.startsWith("/serie/"));
  document.getElementById("navShop").classList.toggle("active", h.startsWith("/shop"));
  menuTravaux(false);
  ouvrirPanier(false);
  nav.classList.remove("open");
  fadeIn(app);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", router);
router();

/* ---------- Visionneuse ---------- */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
let liste = [], pos = 0;

function ouvrir(photos, n) { liste = photos; pos = n; afficher(); lb.classList.add("open"); }
function fermer() { lb.classList.remove("open"); }
function afficher() {
  lbImg.src = liste[pos].src;
  const t = liste[pos].titre;
  document.getElementById("lbCount").textContent = (t ? t + " — " : "") + `${pos + 1} / ${liste.length}`;
}
function bouger(d) { pos = (pos + d + liste.length) % liste.length; afficher(); }

document.getElementById("lbClose").onclick = fermer;
document.getElementById("lbPrev").onclick = () => bouger(-1);
document.getElementById("lbNext").onclick = () => bouger(1);
lbImg.onclick = () => bouger(1);
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") fermer();
  if (e.key === "ArrowLeft") bouger(-1);
  if (e.key === "ArrowRight") bouger(1);
});
