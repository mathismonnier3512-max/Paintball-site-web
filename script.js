/* Fonctionnement du site. Rien à modifier ici : tout est dans contenu.js */
const $ = (id) => document.getElementById(id);
const C = CONTENU;

// Rend un texte sûr à insérer dans la page (&, <, >, guillemets)
const t = (texte) => String(texte ?? "").replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const image = (src, alt = "") => `<img src="${t(src)}" alt="${t(alt)}">`;

/* Couleurs */
for (const [nom, valeur] of Object.entries(C.couleurs)) {
  document.documentElement.style.setProperty(`--${nom}`, valeur);
}

/* En-tête */
const tel = `<a href="tel:${t(C.telephone.replace(/\s/g, ""))}">${t(C.telephone)}</a>`;
const mail = `<a href="mailto:${t(C.email)}">${t(C.email)}</a>`;
$("coordonnees").innerHTML = `<span>${t(C.adresse)}</span>${tel}${mail}`;
$("actions").innerHTML = [C.boutonDevis, C.boutonReserver]
  .map((b) => `<a href="${t(b.lien)}">${t(b.texte)}</a>`).join("");
$("logo").innerHTML = image(C.logo, C.nom);

$("menu").innerHTML = C.menu.map((m) => `
  <div class="entree ${m.sousMenu ? "avec-sous-menu" : ""}">
    <a href="${t(m.lien)}">${t(m.texte)}</a>
    ${m.sousMenu ? `<div class="sous-menu">${m.sousMenu
      .map((s) => `<a href="${t(s.lien)}">${t(s.texte)}</a>`).join("")}</div>` : ""}
  </div>`).join("");

const icones = {
  facebook: '<path fill="currentColor" d="M14 22v-8h3l.5-4H14V7.5c0-1.100.4-2 2-2h1.700V2.100C17.400 2 16.300 2 15 2c-3 0-5 1.800-5 5v3H7v4h3v8z"/>',
  instagram: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300" fill="currentColor"/>',
};
$("reseaux").innerHTML = ["facebook", "instagram"].filter((r) => C[r]).map((r) =>
  `<a href="${t(C[r])}" target="_blank" rel="noopener" aria-label="${r}"><svg viewBox="0 0 24 24" aria-hidden="true">${icones[r]}</svg></a>`).join("");

const ouvrirMenu = (ouvert) => {
  $("menu").classList.toggle("ouvert", ouvert);
  $("burger").setAttribute("aria-expanded", ouvert);
};
$("burger").onclick = () => ouvrirMenu(!$("menu").classList.contains("ouvert"));
$("menu").addEventListener("click", (e) => { if (e.target.closest("a")) ouvrirMenu(false); });

/* ===== Page d'accueil ===== */
if ($("accueil")) {
  /* Grand bandeau */
  $("diapos").innerHTML = C.diapos.map((d, i) => {
    const h = i === 0 ? "h1" : "h2";
    return `<div class="diapo">${image(d.image)}<${h}>${t(d.titre)}</${h}><p>${t(d.texte)}</p>
      <a href="${t(d.lien)}">${t(d.bouton)}</a></div>`;
  }).join("");
  $("points").innerHTML = C.diapos.map((_, i) =>
    `<button aria-label="Afficher la diapo ${i + 1}"></button>`).join("");

  const diapos = [...$("diapos").children];
  const points = [...$("points").children];
  let actuelle = 0;
  let pause = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function afficher(n) {
    actuelle = n;
    diapos.forEach((d, i) => d.classList.toggle("active", i === n));
    points.forEach((p, i) => p.setAttribute("aria-current", i === n));
  }
  // Un clic sur un point arrête le défilement automatique
  points.forEach((p, i) => { p.onclick = () => { pause = true; afficher(i); }; });
  if (diapos.length) afficher(0);
  if (diapos.length > 1) {
    setInterval(() => {
      if (!pause && !$("accueil").matches(":hover, :focus-within")) {
        afficher((actuelle + 1) % diapos.length);
      }
    }, C.secondesParDiapo * 1000);
  }

  /* Offres */
  $("titre-offres").textContent = C.titreOffres;
  $("piste").innerHTML = C.offres.map((o) =>
    `<a class="offre" href="${t(o.lien)}">${image(o.image)}<h3>${t(o.titre)}</h3>
      ${o.prix ? `<span class="pastille">${t(o.prix)}</span>` : ""}
      <div class="details">${o.niveau ? `<strong>${t(o.niveau)}</strong>` : ""}${o.texte ? `<p>${t(o.texte)}</p>` : ""}
        <dl>${[["Durée", o.duree], ["Venir en avance", o.avance]]
        .filter(([, valeur]) => valeur)
        .map(([nom, valeur]) => `<div><dt>${nom}</dt><dd>${t(valeur)}</dd></div>`).join("")}</dl></div></a>`).join("");

  function defiler(sens) {
    const p = $("piste");
    const fin = p.scrollWidth - p.clientWidth;
    const pas = p.firstElementChild.offsetWidth + parseFloat(getComputedStyle(p).columnGap);
    let cible = p.scrollLeft + sens * pas;
    if (sens > 0 && p.scrollLeft >= fin - 5) cible = 0;     // retour au début
    if (sens < 0 && p.scrollLeft <= 5) cible = fin;         // aller à la fin
    p.scrollTo({ left: cible, behavior: "smooth" });
  }
  $("precedent").onclick = () => defiler(-1);
  $("suivant").onclick = () => defiler(1);

  /* Carte */
  $("titre-carte").textContent = C.titreCarte;
  $("cadre-carte").innerHTML = C.adresseCarte
    ? `<iframe title="Carte : ${t(C.nom)}" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(C.adresseCarte)}&output=embed"></iframe>`
    : `<div class="manque">Carte à ajouter : écrire l'adresse dans "adresseCarte"</div>`;

  /* Les deux blocs sous la carte */
  $("evenements").innerHTML = C.evenements.map((v, i) => `
    <article class="evenement">
      <div class="photo">${image(v.image)}</div>
      <h2>${t(v.titre)}</h2>
      <p>${t(v.texte)}</p>
      ${v.lien ? `<a class="bouton" href="${t(v.lien)}">${t(v.bouton)}</a>`
        : `<button class="bouton" aria-expanded="false" aria-controls="suite-${i}">${t(v.bouton)}</button>
      <p class="suite" id="suite-${i}" hidden>${t(v.suite)}</p>`}
    </article>`).join("");
  $("evenements").addEventListener("click", (e) => {
    const b = e.target.closest("button.bouton");
    if (!b) return;
    const suite = $(b.getAttribute("aria-controls"));
    suite.hidden = !suite.hidden;
    b.setAttribute("aria-expanded", !suite.hidden);
  });
}

/* ===== Page Terrains & scénarios ===== */
if ($("terrains")) {
  $("titre-terrains").textContent = C.titreTerrains;
  $("texte-terrains").textContent = C.texteTerrains;
  $("terrains").innerHTML = C.terrains.map((r) => `
    <article class="terrain">
      <div class="photo">${image(r.image)}</div>
      <div>
        <h2>${t(r.nom)}</h2>
        <p>${t(r.texte)}</p>
        <dl>${[["Style", r.style], ["Joueurs", r.joueurs], ["Obstacles", r.obstacles]]
          .filter(([, valeur]) => valeur)
          .map(([nom, valeur]) => `<div><dt>${nom}</dt><dd>${t(valeur)}</dd></div>`).join("")}</dl>
      </div>
    </article>`).join("");
  $("titre-scenarios").textContent = C.titreScenarios;
  $("scenarios").innerHTML = C.scenarios.map((s) =>
    `<article class="scenario"><h3>${t(s.nom)}</h3><p>${t(s.texte)}</p></article>`).join("");
}

/* Pied de page */
$("pied").innerHTML = `<h2>${t(C.nom)}</h2><p>${t(C.adresse)}</p><p>${tel}</p><p>${mail}</p>`;

/* Image absente : afficher le nom du fichier attendu */
document.querySelectorAll("img").forEach((img) => {
  const remplacer = () => {
    const cadre = document.createElement(img.closest(".logo") ? "span" : "div");
    if (img.closest(".logo")) {
      cadre.textContent = C.nom;
    } else {
      cadre.className = "manque";
      cadre.textContent = `Image à ajouter : ${img.getAttribute("src")}`;
    }
    img.replaceWith(cadre);
  };
  if (img.complete && !img.naturalWidth) remplacer();
  else img.addEventListener("error", remplacer);
});
