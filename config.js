/* =========================================================
   CONFIGURATION DU SITE — modifie ce fichier pour tout changer
   ========================================================= */

const SITE = {
  nom: "Clémence Francisco Martin",
  sousTitre: "Photographer",
  // pas d’adresse email affichée : les messages passent par le formulaire du site (Web3Forms)
  web3formsCle: "11cd1371-b890-44c9-9de8-1af9061fd250",   // clé « Access Key » reçue de web3forms.com (elle peut être visible, c’est prévu pour)
  instagram: "https://www.instagram.com/clemenceonfilm/",

  photoAbout: "images/about/portrait.jpg",   // photo timbre de la page À propos

  // Mentions légales & CGV (page en bas du site) : obligatoires pour vendre en ligne en France
  legal: {
    statut: "artiste-auteure",
    adresse: "Les Morins, 36150 Guilly",
    siret: "",       // numéro SIRET (la ligne n’apparaît pas tant qu’il est vide)
    telephone: "NjM5MzI3NDY3MzMr",   // numéro codé (jamais écrit en clair, contre les robots) : pour le changer, demande-moi
    email: "",       // adresse dédiée à la boutique (la ligne n’apparaît pas tant qu’elle est vide)
    tva: "TVA non applicable, article 293 B du CGI",   // à adapter selon ton statut
    mediateur: "",   // médiateur de la consommation (la phrase n’apparaît pas tant qu’il est vide)
  },

  // Boutique : toutes les photos en cartes postales A5 et en tirages
  boutique: {
    prix: 6,          // prix d’une carte postale A5
    // Tirages argentiques Lambda (papier photo Fuji satiné, labo Picto) : formats proposés et prix d’un tirage.
    // pixelsMin = taille minimale de la photo du site (grand côté, en pixels) pour proposer ce format :
    // les photos trop petites (scans basse définition) restent en carte postale uniquement.
    tirages: [
      { id: "20x30", nom: "20 × 30 cm", prix: 60,  pixelsMin: 2000 },
      { id: "30x45", nom: "30 × 45 cm", prix: 110, pixelsMin: 2800 },
      // { id: "40x60", nom: "40 × 60 cm", prix: 190, pixelsMin: 2800 },  // seulement si tes négatifs sont rescannés en très haute définition
    ],
    devise: "EUR",    // EUR, BRL, USD…
    // séries affichées en premier dans la boutique (les autres suivent dans l'ordre habituel)
    seriesEnPremier: ["vulvanesque"],
    // photos qui ne sont pas vendues (elles restent visibles dans leur série)
    pasEnVente: [
      "images/femmefourchette/photo01.jpg",   // Forking Woman N° 02 (IMG_1366)
      "images/femmefourchette/photo02.jpg",   // Forking Woman N° 03 (IMG_1370)
      "images/femmefourchette/photo07.jpg",   // Forking Woman N° 07 (IMG_1433)
      "images/femmefourchette/photo12.jpg",   // Aphrodite
      "images/femmefourchette/photo13.jpg",   // Pick & Choose
      "images/femmefourchette/photo14.jpg",   // Triclinium
      // Tête à Tête : seules les 3 photos de baseball (N° 01, 02, 03) sont en vente
      "images/tete-a-tete/photo05.jpg",
      "images/tete-a-tete/photo02.jpg",
      "images/tete-a-tete/photo10.jpg",
      "images/tete-a-tete/photo04.jpg",
      "images/tete-a-tete/photo11.jpg",
      "images/tete-a-tete/photo03.jpg",
    ],
  },

  about: `<h1 class="about-titre"><span class="who">Who?</span> <span class="how">How?</span></h1>
<p>In my work, I love to capture intimacy, the intimacy of places, faces, streets, meals, and, as difficult as it may seem, thoughts.<br>
Colorful kitsch, or black and white.</p>
<p>I chose film photography mainly to relearn how to bring patience back into the process, along with the wait that comes with it. To build my roll one frame at a time, like a puzzle, thinking carefully about what I’ll let into it and what I’ll leave out, and from what angle.</p>`,

  /* Tes séries de photos.
     - Mets tes images dans le dossier /images/nom-de-la-serie/
     - Remplace les URLs ci-dessous par "images/nom-de-la-serie/photo1.jpg" etc. */
  series: [ 
    {
      id: "femmefourchette",
      titre: "Forking Woman, For King Woman",
      couverture: "images/femmefourchette/photo10.jpg",   // photo de l’accueil : Mononoké (IMG_1444)
      annee: "2026",
      description: "binge-eat, big hit",
      texte: `
<p class="t-titre">Dictons en tout genre ;</p>
<p>« Dis-moi ce que tu manges, je te dirai ce que tu es »<br>« tu es ce que tu manges »</p>
<p class="t-titre">Mensonges à la con ;</p>
<p>« ah non, je déjeune jamais le matin »<br>« j’ai pas faim »<br>« non merci, c’est trop sucré pour moi »</p>
<p class="t-titre">Commentaires en tout genre ;</p>
<p>« ouh là, je vais jamais finir tout ça »<br>« ah je roule, j’ai mangé pour quatre »<br>« faut manger lentement pour être vite rassasié »</p>
<hr>
<p class="t-intime">Mais dans l’intime,<br>de moi à moi,</p>
<p class="t-question">que reste-t-il de cette parade<br>nourricière ? Loin des conventions<br>sociales et des restrictions, la<br>fringale persiste, quelle en sera la<br>limite cette fois ?</p>
<p class="t-italique">L’écœurement, le ballonnement, le vomissement ?</p>
<p class="t-hideuse">Hideuse, souillée, bâfrée.</p>
<p>J’ai tout gâché, pourtant j’étais si près.<br><em>Moi, femme sculptée, moi musclée, moi désirée,<br>moi baisée, moi aimée, moi sexualisée ?</em></p>
<p class="t-objet">Moi objet</p>`,
      photos: [
        // rangée 1 : seule en grand
        { src: "images/femmefourchette/photo03.jpg", titre: "La Madeleine pénitente" },  // IMG_1375
        // rangée 2 : côte à côte
        "images/femmefourchette/photo01.jpg",  // IMG_1366
        "images/femmefourchette/photo02.jpg",  // IMG_1370
        // rangée 3 : côte à côte
        "images/femmefourchette/photo04.jpg",  // IMG_1377
        { src: "images/femmefourchette/photo08.jpg", titre: "Rubis sur l’ongle" },  // IMG_1438
        // rangée 4 : seule en grand
        { src: "images/femmefourchette/photo09.jpg", titre: "La Mort de Marat" },  // IMG_1442
        // rangée 5 : côte à côte
        "images/femmefourchette/photo07.jpg",  // IMG_1433
        { src: "images/femmefourchette/photo10.jpg", titre: "Mononoké" },  // IMG_1444
        // rangée 6 : côte à côte (deux portraits)
        { src: "images/femmefourchette/photo05.jpg", titre: "équilibre" },  // IMG_1390
        { src: "images/femmefourchette/photo12.jpg", titre: "Aphrodite" },  // IMG_1901
        // rangée 7 : côte à côte (deux portraits)
        { src: "images/femmefourchette/photo11.jpg", titre: "La Briochée" },  // IMG_1853
        { src: "images/femmefourchette/photo06.jpg", titre: "Clockwork Banana" },  // IMG_1412
        // rangée 8 : côte à côte
        { src: "images/femmefourchette/photo13.jpg", titre: "Pick & Choose" },  // IMG_1904
        { src: "images/femmefourchette/photo14.jpg", titre: "Triclinium" },  // IMG_1921
      ],
      disposition: [1, 2, 2, 1, 2, 2, 2, 2],
    },
    {
      id: "vulvanesque",
      titre: "Vulvanesque",
      annee: "2026",
      description: "",
      photos: [
        // seule en grand
        "images/vulvanesque/photo01.jpg",  // F1030002
        // côte à côte
        "images/vulvanesque/photo04.jpg",  // F1030006
        "images/vulvanesque/photo06.jpg",  // F1030008
        // seule en grand
        "images/vulvanesque/photo03.jpg",  // F1030004
        // moyenne, décalée à gauche
        "images/vulvanesque/photo07.jpg",  // F1030009
        // côte à côte
        "images/vulvanesque/photo02.jpg",  // F1030003
        "images/vulvanesque/photo05.jpg",  // F1030007
        // seule en grand
        "images/vulvanesque/photo08.jpg",  // F1030010
        // côte à côte : maisons sous la montagne + vue sur la ville
        "images/vulvanesque/photo09.jpg",
        "images/vulvanesque/photo10.jpg",
        // seule : la colline couverte de maisons dans la brume
        "images/vulvanesque/photo11.jpg",
      ],
      disposition: [1, 2, 1, "gauche", 2, 1, 2, 1],
    },
    {
      id: "peixe",
      titre: "Peixe",
      annee: "2026",
      description: `Au port - Camille : <a href="https://www.youtube.com/watch?v=NC_Ln12Yspg" target="_blank" rel="noopener">{ecouter}</a>`,
      photos: [
        "images/peixe/photo01.jpg",
        "images/peixe/photo02.jpg",
        "images/peixe/photo03.jpg",
        "images/peixe/photo04.jpg",
        "images/peixe/photo05.jpg",
        "images/peixe/photo06.jpg",
        "images/peixe/photo07.jpg",
        "images/peixe/photo08.jpg",
        // le même pêcheur, deux photos l'une en dessous de l'autre
        "images/peixe/photo09.jpg",   // penché sur son bateau
        "images/peixe/photo12.jpg",   // assis sur le bateau (venait de Tête à Tête)
        "images/peixe/photo10.jpg",
        "images/peixe/photo11.jpg",
      ],
    },
    {
      id: "tete-a-tete",
      titre: "Tête à Tête",
      annee: "2024-2026",
      description: "Portraits",
      photos: [
        // ===== BLEUS =====
        // seule en grand
        "images/tete-a-tete/photo06.jpg",  // F1000007
        // côte à côte
        "images/tete-a-tete/photo08.jpg",  // F1000010
        "images/tete-a-tete/photo07.jpg",  // F1000009
        // seule en grand
        "images/tete-a-tete/photo05.jpg",  // 000418220028
        // seule en grand
        "images/tete-a-tete/photo02.jpg",  // 000001360013
        // ===== TONS CHAUDS =====
        // seule en grand
        "images/tete-a-tete/photo10.jpg",  // F1010030
        // ===== NOIR ET BLANC =====
        // seule en grand
        "images/tete-a-tete/photo11.jpg",  // F1030020
        // côte à côte
        "images/tete-a-tete/photo03.jpg",  // 000418210007
        "images/tete-a-tete/photo04.jpg",  // 000418210021
      ],
      disposition: [1, 2, 1, 1, 1, 1, 2],
    },
    {
      id: "banho-de-folhas",
      miseEnPage: "une-par-une",   // sur ordinateur : chaque photo seule, en grand, l’une sous l’autre
      titre: "Banho de Folhas",
      annee: "2025",
      description: "Ter um sonho todo azul, azul da cor do mar",   // en gris, italique, plus petit (voir style.css)
      photos: [
        // ouverture : la plage, vue large
        "images/banho-de-folhas/photo01.jpg",  // F1000024
        // côte à côte : détails de plage (maillot rouge, chaise et verres)
        "images/banho-de-folhas/photo02.jpg",  // F1010021
        "images/banho-de-folhas/photo03.jpg",  // F1000021
        // seule en grand : le baiser
        "images/banho-de-folhas/photo04.jpg",  // F1010011
        // côte à côte : le jeune homme à la serviette et le linge qui sèche (scans, plus petits)
        "images/banho-de-folhas/photo05.jpg",  // img028
        "images/banho-de-folhas/photo06.jpg",  // img033
        // fin : la piscine
        "images/banho-de-folhas/photo07.jpg",  // F1000034
      ],
      disposition: [1, 2, 1, 2, 1],
    },
  ],
};
