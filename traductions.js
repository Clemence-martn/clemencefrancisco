/* =========================================================
   TRADUCTIONS DU SITE — anglais, français, portugais, espagnol
   Pour corriger un texte, modifie-le ici dans la bonne langue.
   Les titres des séries, les titres des photos et le poème
   de Forking Woman restent dans leur langue d'origine (ce sont des œuvres).
   ========================================================= */

const LANGUES = {
  en: "English",
  fr: "Français",
  pt: "Português",
  es: "Español",
};

const TEXTES = {
  /* ---------------- ANGLAIS ---------------- */
  en: {
    metier: "Photographer",
    menu: "Menu",
    work: "Work",
    about: "About",
    contact: "Contact",
    droits: "All rights reserved. No reproduction or use for AI training.",
    langue: "Language",

    aboutTexte: `<h1 class="about-titre"><span class="who">Who?</span> <span class="how">How?</span></h1>
<p>In my work, I love to capture intimacy, the intimacy of places, faces, streets, meals, and, as difficult as it may seem, thoughts.<br>
<span class="kitsch">Colorful kitsch</span>, or black and white.</p>
<p>I chose film photography mainly to relearn how to bring patience back into the process, along with the wait that comes with it. To build my roll one frame at a time, like a puzzle, thinking carefully about what I’ll let into it and what I’ll leave out, and from what angle.</p>`,

    contactTitre: "Drop me a line",
    contactIntro: "Feel free to write to me with any questions, proposals, or anything else, as long as it’s about photography :))",
    contactMe: "Contact me :",
    abonner: "Subscribe",
    abonnerSujet: "Subscribe",
    abonnerMessage: "Hello! I’d like to be notified when you post new photos.",
    ecouter: "listen",

    // Formulaire de message
    ecrireTitre: "Write me a message",
    ecrireMessage: "write a message",
    commandeVotre: "Your order",
    formNom: "Name",
    formEmail: "Email",
    formAdresse: "Shipping address",
    formMessage: "Message",
    formEnvoyer: "Send",
    formEnvoi: "Sending…",
    formMerci: "Thank you! Your message has been sent, I’ll get back to you soon.",
    formErreur: "Oops, the message couldn’t be sent. Please try again later or write to me on Instagram.",
    // Mentions légales
    legalLien: "Legal notice &amp; terms of sale",
    legalLangue: "These legal notices and terms of sale are written in French, which is the legally binding version.",
    accepterCGV: "By ordering, you accept the <a href=\"#/mentions-legales\">terms of sale</a>.",
    // Boutique
    tirages: "Prints",
    tirage: "Print",
    tirageInfo: "Chromogenic Lambda print on Fuji satin photo paper 230 g (unframed) · Limited edition of 30, signed and numbered",
    choisirFormat: "Size",
    aPartirDe: "from",
    carteSeulement: "Postcard only",
    shop: "Shop",
    shopTitre: "Postcards",
    format: "A5 postcard",
    ajouter: "Add to cart",
    dansPanier: "In cart",
    panier: "Cart",
    panierVide: "Your cart is empty.",
    total: "Total",
    commander: "Order",
    commandeNote: "I’ll reply by email to arrange payment and shipping.",
    commandeSujet: "Shop order",
    commandeBonjour: "Hello! I’d like to order:",
    commandeAdresse: "Name:\nShipping address:",
    fermer: "Close",
    retirer: "Remove",

    series: {
      femmefourchette: "binge-eat, big hit",
      "tete-a-tete": "Portraits",
    },
  },

  /* ---------------- FRANÇAIS ---------------- */
  fr: {
    metier: "Photographe",
    menu: "Menu",
    work: "Travaux",
    about: "À propos",
    contact: "Contact",
    droits: "Tous droits réservés. Reproduction et usage pour l’entraînement d’IA interdits.",
    langue: "Langue",

    aboutTexte: `<h1 class="about-titre"><span class="who">Qui&#8239;?</span> <span class="how">Comment&#8239;?</span></h1>
<p>Dans mon travail, j’aime saisir l’intimité&#8239;: celle des lieux, des visages, des rues, des repas et, aussi difficile que cela puisse paraître, des pensées.<br>
Du <span class="kitsch">Kitsch coloré</span>, au noir et blanc.</p>
<p>J’ai choisi la photographie argentique avant tout pour réapprendre la patience, et l’attente qui l’accompagne. Construire ma pellicule image après image, comme un puzzle, en pensant soigneusement à ce que j’y laisse entrer, à ce que je laisse de côté, et sous quel angle.</p>`,

    contactTitre: "Écrivez-moi",
    contactIntro: "N’hésitez pas à m’écrire pour toute question, proposition ou autre, du moment que cela concerne la photographie :))",
    contactMe: "Me contacter&#8239;:",
    abonner: "S’abonner",
    abonnerSujet: "Abonnement",
    abonnerMessage: "Bonjour ! J’aimerais être prévenu·e quand vous publiez de nouvelles photos.",
    ecouter: "écouter",

    // Formulaire de message
    ecrireTitre: "Écrivez-moi",
    ecrireMessage: "écrire un message",
    commandeVotre: "Votre commande",
    formNom: "Nom",
    formEmail: "Email",
    formAdresse: "Adresse de livraison",
    formMessage: "Message",
    formEnvoyer: "Envoyer",
    formEnvoi: "Envoi…",
    formMerci: "Merci ! Votre message est bien envoyé, je vous réponds vite.",
    formErreur: "Oups, l’envoi n’a pas marché. Réessayez plus tard ou écrivez-moi sur Instagram.",
    // Mentions légales
    legalLien: "Mentions légales &amp; CGV",
    legalLangue: "",
    accepterCGV: "En commandant, vous acceptez les <a href=\"#/mentions-legales\">conditions générales de vente</a>.",
    // Boutique
    tirages: "Tirages",
    tirage: "Tirage",
    tirageInfo: "Tirage argentique Lambda sur papier photo Fuji satiné 230 g (sans cadre) · Édition limitée à 30 exemplaires, signée et numérotée",
    choisirFormat: "Format",
    aPartirDe: "à partir de",
    carteSeulement: "Carte postale uniquement",
    shop: "Boutique",
    shopTitre: "Cartes postales",
    format: "Carte postale A5",
    ajouter: "Ajouter au panier",
    dansPanier: "Dans le panier",
    panier: "Panier",
    panierVide: "Votre panier est vide.",
    total: "Total",
    commander: "Commander",
    commandeNote: "Je vous réponds par email pour le paiement et la livraison.",
    commandeSujet: "Commande boutique",
    commandeBonjour: "Bonjour ! J’aimerais commander :",
    commandeAdresse: "Nom :\nAdresse de livraison :",
    fermer: "Fermer",
    retirer: "Retirer",

    series: {
      femmefourchette: "binge-eat, big hit",
      "tete-a-tete": "Portraits",
    },
  },

  /* ---------------- PORTUGAIS (Brésil) ---------------- */
  pt: {
    metier: "Fotógrafa",
    menu: "Menu",
    work: "Trabalhos",
    about: "Sobre",
    contact: "Contato",
    droits: "Todos os direitos reservados. Proibida a reprodução e o uso para treinamento de IA.",
    langue: "Idioma",

    aboutTexte: `<h1 class="about-titre"><span class="who">Quem?</span> <span class="how">Como?</span></h1>
<p>No meu trabalho, eu gosto de captar a intimidade: a dos lugares, dos rostos, das ruas, das refeições e, por mais difícil que pareça, dos pensamentos.<br>
Do <span class="kitsch">kitsch colorido</span> ao preto e branco.</p>
<p>Escolhi a fotografia analógica, antes de tudo, para reaprender a paciência e a espera que vem junto com ela. Montar meu rolo quadro a quadro, como um quebra-cabeça, pensando com cuidado no que deixo entrar, no que deixo de fora e de que ângulo.</p>`,

    contactTitre: "Bater um papo",
    contactPonct: "?!",
    contactIntro: "Pode mandar mensagem à vontade: dúvida, proposta, o que for, desde que seja papo de fotografia :))",
    contactMe: "Fale comigo:",
    abonner: "Inscreva-se",
    abonnerSujet: "Inscrição",
    abonnerMessage: "Olá! Gostaria de ser avisado(a) quando você publicar novas fotos.",
    ecouter: "ouvir",

    // Formulaire de message
    ecrireTitre: "Me escreva",
    ecrireMessage: "mandar uma mensagem",
    commandeVotre: "Seu pedido",
    formNom: "Nome",
    formEmail: "E-mail",
    formAdresse: "Endereço de entrega",
    formMessage: "Mensagem",
    formEnvoyer: "Enviar",
    formEnvoi: "Enviando…",
    formMerci: "Obrigada! Sua mensagem foi enviada, respondo em breve.",
    formErreur: "Ops, a mensagem não foi enviada. Tente de novo mais tarde ou me escreva no Instagram.",
    // Mentions légales
    legalLien: "Avisos legais e condições de venda",
    legalLangue: "Estes avisos legais e condições de venda estão redigidos em francês, que é a versão juridicamente válida.",
    accepterCGV: "Ao fazer o pedido, você aceita as <a href=\"#/mentions-legales\">condições de venda</a>.",
    // Boutique
    tirages: "Impressões",
    tirage: "Impressão",
    tirageInfo: "Ampliação fotográfica Lambda em papel fotográfico Fuji acetinado 230 g (sem moldura) · Edição limitada a 30 exemplares, assinada e numerada",
    choisirFormat: "Tamanho",
    aPartirDe: "a partir de",
    carteSeulement: "Somente cartão-postal",
    shop: "Loja",
    shopTitre: "Cartões-postais",
    format: "Cartão-postal A5",
    ajouter: "Adicionar ao carrinho",
    dansPanier: "No carrinho",
    panier: "Carrinho",
    panierVide: "Seu carrinho está vazio.",
    total: "Total",
    commander: "Fazer pedido",
    commandeNote: "Respondo por e-mail para combinar pagamento e envio.",
    commandeSujet: "Pedido da loja",
    commandeBonjour: "Olá! Gostaria de encomendar:",
    commandeAdresse: "Nome:\nEndereço de entrega:",
    fermer: "Fechar",
    retirer: "Remover",

    series: {
      femmefourchette: "binge-eat, big hit",
      "tete-a-tete": "Retratos",
    },
  },

  /* ---------------- ESPAGNOL ---------------- */
  es: {
    metier: "Fotógrafa",
    menu: "Menú",
    work: "Trabajos",
    about: "Sobre mí",
    contact: "Contacto",
    droits: "Todos los derechos reservados. Prohibida la reproducción y el uso para entrenar IA.",
    langue: "Idioma",

    aboutTexte: `<h1 class="about-titre"><span class="who">¿Quién?</span> <span class="how">¿Cómo?</span></h1>
<p>En mi trabajo me encanta capturar la intimidad: la de los lugares, los rostros, las calles, las comidas y, por difícil que parezca, los pensamientos.<br>
<span class="kitsch">Kitsch colorido</span>, o blanco y negro.</p>
<p>Elegí la fotografía analógica sobre todo para volver a aprender a tener paciencia en el proceso, junto con la espera que conlleva. Construir mi carrete fotograma a fotograma, como un rompecabezas, pensando con calma qué dejo entrar, qué dejo fuera, y desde qué ángulo.</p>`,

    contactTitre: "¡Escríbeme",
    contactIntro: "No dudes en escribirme con cualquier pregunta, propuesta o lo que sea, siempre que tenga que ver con la fotografía :))",
    contactMe: "Contacto:",
    abonner: "Suscríbete",
    abonnerSujet: "Suscripción",
    abonnerMessage: "¡Hola! Me gustaría recibir un aviso cuando publiques fotos nuevas.",
    ecouter: "escuchar",

    // Formulaire de message
    ecrireTitre: "Escríbeme",
    ecrireMessage: "escribir un mensaje",
    commandeVotre: "Tu pedido",
    formNom: "Nombre",
    formEmail: "Correo",
    formAdresse: "Dirección de envío",
    formMessage: "Mensaje",
    formEnvoyer: "Enviar",
    formEnvoi: "Enviando…",
    formMerci: "¡Gracias! Tu mensaje se ha enviado, te responderé pronto.",
    formErreur: "Vaya, el mensaje no se pudo enviar. Inténtalo más tarde o escríbeme en Instagram.",
    // Mentions légales
    legalLien: "Aviso legal y condiciones de venta",
    legalLangue: "Este aviso legal y las condiciones de venta están redactados en francés, que es la versión jurídicamente válida.",
    accepterCGV: "Al hacer el pedido, aceptas las <a href=\"#/mentions-legales\">condiciones de venta</a>.",
    // Boutique
    tirages: "Impresiones",
    tirage: "Impresión",
    tirageInfo: "Copia fotográfica Lambda en papel fotográfico Fuji satinado de 230 g (sin marco) · Edición limitada a 30 ejemplares, firmada y numerada",
    choisirFormat: "Tamaño",
    aPartirDe: "desde",
    carteSeulement: "Solo en postal",
    shop: "Tienda",
    shopTitre: "Postales",
    format: "Postal A5",
    ajouter: "Añadir al carrito",
    dansPanier: "En el carrito",
    panier: "Carrito",
    panierVide: "Tu carrito está vacío.",
    total: "Total",
    commander: "Hacer pedido",
    commandeNote: "Te respondo por correo para acordar el pago y el envío.",
    commandeSujet: "Pedido de la tienda",
    commandeBonjour: "¡Hola! Me gustaría pedir:",
    commandeAdresse: "Nombre:\nDirección de envío:",
    fermer: "Cerrar",
    retirer: "Quitar",

    series: {
      femmefourchette: "binge-eat, big hit",
      "tete-a-tete": "Retratos",
    },
  },
};
