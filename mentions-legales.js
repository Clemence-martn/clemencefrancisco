/* =========================================================
   MENTIONS LÉGALES, CGV ET DONNÉES PERSONNELLES (page #/mentions-legales)
   Les informations personnelles (adresse, SIRET, téléphone…) se remplissent
   dans config.js, partie « legal ». Texte en français (version qui fait foi).
   À faire relire par un·e juriste ou l'Urssaf / la Maison des artistes si besoin.
   ========================================================= */

function texteMentionsLegales() {
  const L = SITE.legal || {};
  const B = SITE.boutique || {};
  const v = x => x ? x : `<span class="a-completer">[à compléter]</span>`;
  const ligne = (nom, valeur) => valeur ? `${nom} : ${valeur}<br>\n` : "";   // ligne cachée tant que l'info est vide
  // téléphone : codé dans config.js et affiché seulement après un clic (les robots ne le voient pas)
  const tel = L.telephone ? `Téléphone : <button type="button" class="legal-tel" data-tel="${L.telephone}">afficher le numéro</button><br>\n` : "";
  const euros = n => `${String(n).replace(".", ",")} €`;
  const formats = (B.tirages || []).map(f => f.nom).join(" ou ");

  return `
<h1 class="contact-titre">Mentions légales &amp; CGV</h1>
<p class="legal-maj">Dernière mise à jour : 7 décembre 2026</p>

<h2>1. Mentions légales</h2>
<p><b>Éditrice du site et vendeuse</b> : ${SITE.nom}, ${v(L.statut)}<br>
Adresse : ${v(L.adresse)}<br>
${ligne("SIRET", L.siret)}${tel}${ligne("Email", L.email)}Contact : <a href="#/contact" data-ecrire>formulaire de contact</a><br>
${v(L.tva)}<br>
Directrice de la publication : ${SITE.nom}</p>
<p><b>Hébergeur</b> : Netlify, Inc., 101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis (www.netlify.com).</p>

<h2>2. Propriété intellectuelle</h2>
<p>Toutes les photographies et tous les textes de ce site sont la propriété exclusive de ${SITE.nom} et sont protégés par le Code de la propriété intellectuelle. Toute reproduction, représentation, modification ou diffusion, totale ou partielle, sans autorisation écrite est interdite. L’achat d’un tirage ou d’une carte postale donne la propriété de l’objet, mais ne transfère aucun droit d’auteur.</p>
<p>Conformément à l’article L.122-5-3 du Code de la propriété intellectuelle et à l’article 4 de la directive (UE) 2019/790, l’autrice s’oppose expressément à toute fouille de textes et de données (« text and data mining ») sur ce site, notamment pour l’entraînement de systèmes d’intelligence artificielle.</p>

<h2>3. Conditions générales de vente</h2>
<h3>3.1 Champ d’application</h3>
<p>Les présentes conditions s’appliquent à toutes les ventes de cartes postales et de tirages photographiques conclues sur ce site entre ${SITE.nom} (« la vendeuse ») et toute personne qui passe commande (« l’acheteur »). Passer commande implique l’acceptation de ces conditions.</p>

<h3>3.2 Produits</h3>
<ul>
  <li><b>Cartes postales</b> : format A5 (14,8 × 21 cm), impression photographique sur papier satiné.</li>
  <li><b>Tirages</b> : tirages argentiques Lambda sur papier photo Fuji satiné 230 g${formats ? `, au format ${formats}` : ""}, livrés sans cadre. Chaque photo est tirée en édition limitée à 30 exemplaires au maximum, tous formats confondus ; chaque tirage est signé et numéroté au dos par l’autrice. Les tirages sont réalisés à la commande par un laboratoire professionnel.</li>
</ul>
<p>Les photos affichées à l’écran peuvent présenter de légères différences de couleur avec l’objet imprimé, selon les réglages de chaque écran.</p>

<h3>3.3 Prix</h3>
<p>Les prix sont indiqués en euros, toutes taxes comprises (${v(L.tva)}). Les frais de livraison s’ajoutent au prix des articles ; ils sont communiqués par email avant le paiement. Le prix appliqué est celui affiché au moment de la commande.</p>

<h3>3.4 Commande et paiement</h3>
<p>L’acheteur ajoute les articles au panier, puis envoie sa commande avec le formulaire « Commander » (nom, email, adresse de livraison). La vendeuse lui répond par email pour confirmer la disponibilité, indiquer les frais de livraison et convenir du moyen de paiement. La commande est ferme une fois le paiement reçu ; elle est alors préparée et expédiée.</p>

<h3>3.5 Livraison</h3>
<p>Les zones de livraison et les frais d’envoi sont convenus par email avec l’acheteur avant le paiement.</p>
<p>Les tirages étant réalisés à la commande, les colis sont expédiés dans un délai indicatif de 7 à 14 jours ouvrés après réception du paiement, dans un emballage rigide. En tout état de cause, la commande est livrée au plus tard 30 jours après le paiement ; au-delà, l’acheteur peut annuler sa commande dans les conditions de l’article L.216-6 du Code de la consommation. En cas de colis abîmé, l’acheteur est invité à le signaler dès réception, avec une photo, via le formulaire de contact.</p>

<h3>3.6 Droit de rétractation</h3>
<p>Conformément aux articles L.221-18 et suivants du Code de la consommation, l’acheteur dispose de 14 jours à compter de la réception de sa commande pour se rétracter, sans avoir à se justifier. Il informe la vendeuse de sa décision par une déclaration claire (via le formulaire de contact${L.email ? " ou par email" : ""}), en utilisant s’il le souhaite le modèle ci-dessous, puis renvoie les articles en bon état, dans leur emballage, au plus tard 14 jours après sa déclaration. Les frais de retour sont à la charge de l’acheteur.</p>
<p>La vendeuse rembourse toutes les sommes versées, y compris les frais de livraison initiaux, au plus tard 14 jours après avoir été informée de la rétractation. Elle peut différer le remboursement jusqu’à la réception des articles. Le remboursement se fait avec le même moyen de paiement que la commande.</p>
<p class="legal-encadre"><b>Modèle de formulaire de rétractation</b><br>
À l’attention de ${SITE.nom}, ${v(L.adresse)}${L.email ? `, ${L.email}` : ""} :<br>
Je vous notifie par la présente ma rétractation du contrat portant sur la vente des biens ci-dessous : …<br>
Commandé le : … / reçu le : …<br>
Nom : … — Adresse : …<br>
Date : … — Signature (uniquement en cas d’envoi papier)</p>

<h3>3.7 Garanties légales</h3>
<p class="legal-encadre">L’acheteur consommateur dispose d’un délai de deux ans à compter de la délivrance du bien pour obtenir la mise en œuvre de la garantie légale de conformité en cas d’apparition d’un défaut de conformité. Durant ce délai, il n’est tenu d’établir que l’existence du défaut de conformité et non la date d’apparition de celui-ci. Il peut obtenir la réparation ou le remplacement du bien, ou à défaut une réduction du prix ou la résolution du contrat (articles L.217-3 à L.217-20 du Code de la consommation). Il bénéficie aussi de la garantie des vices cachés (articles 1641 à 1649 du Code civil).</p>
<p>En pratique : tirage abîmé, mauvaise photo ou mauvais format, l’acheteur contacte la vendeuse, qui propose un remplacement ou un remboursement.</p>

<h3>3.8 Médiation et litiges</h3>
<p>En cas de litige, l’acheteur peut d’abord contacter la vendeuse pour trouver une solution amiable.${L.mediateur ? ` À défaut, il peut recourir gratuitement au médiateur de la consommation : ${L.mediateur}.` : ""} Les présentes conditions sont soumises au droit français.</p>

<h2>4. Données personnelles</h2>
<p><b>Responsable du traitement</b> : ${SITE.nom}. Les données (nom, email, adresse de livraison, contenu des messages) servent uniquement à répondre aux messages, à traiter les commandes et à respecter les obligations comptables. Elles ne sont ni vendues, ni utilisées pour de la publicité. Elles sont conservées 3 ans après le dernier échange, et 10 ans pour les pièces comptables liées à une commande.</p>
<p>Elles sont traitées par Netlify (hébergement du site et réception des messages). Ces services peuvent stocker des données hors de l’Union européenne, avec les garanties prévues par le RGPD (clauses contractuelles types). Le site charge aussi sa police de caractères depuis Google Fonts, ce qui transmet l’adresse IP du visiteur à Google.</p>
<p>Le site ne dépose aucun cookie de suivi ou de publicité. Il garde seulement, dans votre navigateur, la langue choisie et le contenu de votre panier.</p>
<p>Vous pouvez accéder à vos données, les faire corriger ou supprimer en écrivant via le formulaire de contact. Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).</p>`;
}
