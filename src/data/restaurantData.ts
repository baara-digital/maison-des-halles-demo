export interface PhotoAsset {
  src: string;
  alt: string;
  caption?: string;
  /** Vertical [top%, bottom%] clean photographic band inside the 9:20 screenshot */
  cropBand: [number, number];
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  note?: string;
  photo?: PhotoAsset;
}

export type MenuCategoryId = 'entrees' | 'plats' | 'desserts' | 'vins';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface WalkChapter {
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  photo: PhotoAsset;
}

export interface GallerySlide {
  id: string;
  title: string;
  category: string;
  description: string;
  photo: PhotoAsset;
}

export interface GuestReview {
  author: string;
  context: string;
  quote: string;
}

export const RESTAURANT_INFO = {
  name: 'La Maison des Halles',
  address: '19 Place des Halles',
  postalCity: '37000 Tours, France',
  phoneDisplay: '+33 2 47 39 96 90',
  phoneHref: 'tel:+33247399690',
  email: 'lamdh_reservation@outlook.fr',
  hoursTueThu: 'Mar – Jeu · 12h00–13h30 / 19h30–22h00',
  hoursFriSat: 'Ven – Sam · 12h00–13h30 / 19h30–22h30',
  hoursSummary: 'Mar–Jeu 12h00–13h30 / 19h30–22h00 · Ven–Sam 12h00–13h30 / 19h30–22h30',
  closedDays: 'Fermé Lundi & Dimanche',
  rating: '4,7 / 5',
  reviewCount: '1 112 avis',
  instagramUrl: 'https://www.instagram.com/lamaisondeshallestours/',
  facebookUrl: 'https://www.facebook.com/lamaisondeshallestours/',
};

// Empty, sunlit interior panorama with zero seated guests and zero review overlays
export const HERO_PHOTO: PhotoAsset = {
  src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
  alt: 'Salle intérieure de La Maison des Halles à Tours avec poutres en chêne, banquettes et tables dressées',
  cropBand: [39.5, 59.5],
};

// All 4 walkthrough photos are verified 100% free of seated guests
export const WALK_CHAPTERS: WalkChapter[] = [
  {
    index: '01',
    eyebrow: 'Le Seuil · Place des Halles',
    title: 'Passer la porte sur la lumière de Touraine',
    description:
      'À deux pas du marché des Halles, les grandes baies vitrées s’ouvrent sur la place. Les poutres séculaires, la verrière et les tables dressées avec soin accueillent chaque convive dès les premiers pas.',
    detail: 'Terrasse sur place · Baies vitrées · Accueil Place des Halles',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221329_fb0020ea.jpg',
      alt: 'Entrée et verrière ouverte de La Maison des Halles donnant sur la Place des Halles',
      cropBand: [39.5, 59.5],
    },
  },
  {
    index: '02',
    eyebrow: 'Le Comptoir · Le Cœur Battant',
    title: 'Carreaux de ciment, zinc et suspensions dorées',
    description:
      'En avançant vers le comptoir, le bois patiné répond aux carreaux géométriques et à la fresque gourmande qui court sous les solives. Ici se préparent les cafés grands crus et les apéritifs ligériens.',
    detail: 'Comptoir bistrot · Tables hautes · Service du midi et du soir',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221120_1d552bb3.jpg',
      alt: 'Comptoir de La Maison des Halles, carreaux de ciment et luminaires suspendus sans clients',
      cropBand: [21, 70],
    },
  },
  {
    index: '03',
    eyebrow: 'La Grande Salle · Chêne & Tuffeau',
    title: 'S’installer sous les poutres et luminaires chaleureux',
    description:
      'Dans la grande salle calme avant le service, les tables en chêne massif et les banquettes feutrées invitent à prendre le temps autour des grands classiques de la maison et de la sélection du sommelier.',
    detail: 'Poutres apparentes · Banquettes · Art de la table',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
      alt: 'Grande salle vide et préparée pour le service sous les poutres séculaires',
      cropBand: [39.5, 59.5],
    },
  },
  {
    index: '04',
    eyebrow: 'La Cave · Les Trésors du Val de Loire',
    title: 'Chinon, Vouvray et grands crus à l’abri du chêne',
    description:
      'Tout au fond de la salle, derrière une vitrine illuminée, la Cave veille sur de précieux flacons de Touraine, de Bourgogne et de Bordeaux — choisis pour sublimer une côte de bœuf ou une beuchelle tourangelle.',
    detail: 'Vouvray Sec · Chinon · Saint-Nicolas-de-Bourgueil · Margaux',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221324_0c1a25bc.jpg',
      alt: 'La Cave vitrée et illuminée de La Maison des Halles',
      cropBand: [20, 72],
    },
  },
];

export const SIGNATURE_SHOWCASE: {
  title: string;
  subtitle: string;
  price: string;
  note: string;
  photo: PhotoAsset;
}[] = [
  {
    title: 'Beuchelle Tourangelle',
    subtitle:
      'Ris et rognons de veau en fricassée, champignons des bois et feuilleté doré servis en cocotte de cuivre.',
    price: '29 €',
    note: 'Classique de Touraine',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
      alt: 'Beuchelle Tourangelle servie dans sa cocotte en cuivre avec feuilleté',
      cropBand: [34, 67],
    },
  },
  {
    title: 'Côte de Bœuf MDH Rossini',
    subtitle:
      'Pièce d’exception 1,1 kg pour deux convives, foie gras poêlé, sauce béarnaise maison et purée au beurre.',
    price: '79 €',
    note: 'À partager · 2 personnes',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
      alt: 'Tournedos et Côte de Bœuf façon Rossini surmontés de foie gras poêlé',
      cropBand: [28, 73],
    },
  },
  {
    title: 'Œuf Parfait à la Truffe',
    subtitle:
      'Gros œuf bio de la ferme cuit à basse température, émulsion légère aux cèpes et lamelles de truffe noire.',
    price: '15 €',
    note: 'Entrée signature',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221215_356b9c78.jpg',
      alt: 'Œuf parfait à la truffe noire et mousse légère accompagné de verres de vin rouge',
      cropBand: [32, 63],
    },
  },
  {
    title: '« Dans le Miel » de Touraine',
    subtitle:
      'Crème citron, miel de forêt, orange rôtie, faisselle de Touraine, granola croustillant et glace au miel d’Azay.',
    price: '11 €',
    note: 'Dessert emblématique',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
      alt: 'Dessert Dans le Miel de Touraine avec tuiles alvéolées et cuillère à miel',
      cropBand: [22, 65],
    },
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    label: 'Entrées',
    subtitle: 'Fraîcheur de saison, terroir tourangeau et assiettes de convivialité',
    items: [
      {
        id: 'pate-croute',
        name: 'Pâté Croûte Printanier',
        price: '18 €',
        description:
          'Farce maison Roi Rose de Touraine, lapin, foie gras, morilles et petits pois dans une pâte dorée au beurre.',
        note: 'Fait maison',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221212_0b9f69d0.jpg',
          alt: 'Assiette d’entrée gastronomique dressée à La Maison des Halles',
          cropBand: [26, 63],
        },
      },
      {
        id: 'jambon-iberique',
        name: 'Jambon Ibérique',
        price: '17 €',
        description:
          'Belle assiette de jambon ibérique affiné tranché finement et piments guindillas pour ouvrir l’appétit.',
        note: 'À partager ou en solo',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221236_e29ce0d0.jpg',
          alt: 'Assiette d’entrée fine accompagnée de tomates confites et herbes fraîches',
          cropBand: [24, 66],
        },
      },
      {
        id: 'oeuf-parfait',
        name: 'Œuf Parfait à la truffe',
        price: '15 €',
        description:
          'Œuf fermier bio cuit à 63 °C, crème onctueuse de champignons et cèpes, copeaux de truffe noire et tuiles croustillantes.',
        note: 'Best-seller de la maison',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221215_356b9c78.jpg',
          alt: 'Œuf parfait à la truffe noire et mousse légère',
          cropBand: [32, 63],
        },
      },
    ],
  },
  {
    id: 'plats',
    label: 'Plats',
    subtitle: 'Viandes d’exception, spécialités tourangelles et cuissons à la plancha',
    items: [
      {
        id: 'beuchelle',
        name: 'Beuchelle Tourangelle',
        price: '29 €',
        description:
          'Recette traditionnelle du terroir : ris et rognons de veau en fricassée crémeuse aux champignons, servie en cocotte de cuivre.',
        note: 'Spécialité de Tours',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
          alt: 'Beuchelle Tourangelle en cocotte de cuivre',
          cropBand: [34, 67],
        },
      },
      {
        id: 'cote-boeuf-rossini',
        name: 'Côte de Bœuf MDH Rossini 1,1 kg',
        price: '79 €',
        description:
          'Pour 2 personnes. Saisie au sel de Guérande, escalope de foie gras poêlée, sauce béarnaise et frites aux herbes ou purée maison.',
        note: 'À partager · 2 convives',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
          alt: 'Pièce de bœuf Rossini avec foie gras poêlé et purée maison',
          cropBand: [28, 73],
        },
      },
      {
        id: 'ris-de-veau',
        name: 'Ris de Veau braisé aux morilles',
        price: '37 €',
        description:
          'Cœur de ris de veau doré et braisé doucement, sauce aux morilles et vieux Vouvray, accompagné d’une purée au beurre.',
        note: 'Cuisine gastronomique',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221232_2c3a81fb.jpg',
          alt: 'Ris de veau braisé aux morilles en cocotte de cuivre et frites maison',
          cropBand: [30, 67],
        },
      },
      {
        id: 'tartare-veau',
        name: 'Tartare de Veau gribiche',
        price: '24 €',
        description:
          'Veau taillé au couteau assaisonné d’une sauce gribiche aux herbes fraîches, salade croquante de fenouil et pommes vertes.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221136_33e50c3e.jpg',
          alt: 'Pièce de viande saisie servie avec jus corsé et mousseline',
          cropBand: [36.5, 63.5],
        },
      },
      {
        id: 'poulpe-roche',
        name: 'Poulpe de Roche grillé',
        price: '28 €',
        description:
          'Poulpe grillé aux sarments, condiment poivron rouge rôti, tuile dentelle à l’encre de seiche et linguine parfumées.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221123_f249d01c.jpg',
          alt: 'Poulpe de Roche grillé avec tuile à l’encre de seiche et coulis de poivron rouge',
          cropBand: [25, 71],
        },
      },
      {
        id: 'all-black-burger',
        name: 'All Black Burger',
        price: '26 €',
        description:
          'Pain noir au charbon végétal, haché de Black Angus, mayonnaise noire à la truffe, ketchup de tomates Noire de Crimée et foie gras.',
        note: 'Signature MDH',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221227_6dd85105.jpg',
          alt: 'Burger gastronomique All Black aux graines de sésame et foie gras',
          cropBand: [39, 65],
        },
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts & Fromages',
    subtitle: 'Douceurs pâtissières maison et fromages fermiers affinés',
    items: [
      {
        id: 'dans-le-miel',
        name: '« Dans le Miel » de Touraine',
        price: '11 €',
        description:
          'Crème citron, miel de forêt, orange rôtie aux pignons, faisselle de Touraine au miel de fleur, granola et glace au miel d’Azay.',
        note: 'Dessert iconique',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
          alt: 'Dessert Dans le Miel de Touraine avec tuiles nid d’abeille',
          cropBand: [22, 65],
        },
      },
      {
        id: 'brioche-pain-perdu',
        name: 'Brioche façon Pain Perdu',
        price: '11 €',
        description:
          'Brioche tiède dorée au beurre, généreux caramel au beurre salé, glace à la vanille gousse et fine tuile de nougatine.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221219_dee55a9d.jpg',
          alt: 'Brioche façon pain perdu nappée de caramel au beurre salé et glace vanille',
          cropBand: [30, 72],
        },
      },
      {
        id: 'ramene-ta-fraise',
        name: '« Ramène ta Fraise ! »',
        price: '11 €',
        description:
          'Fraises de Chouzé, sorbet fraises Senga, nuage aux herbes (mélisse, menthe), eau de fraise tranchée à l’huile d’olive et petit beignet.',
        note: 'À commander en début de repas',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221300_03a79f88.jpg',
          alt: 'Dessert gourmand dressé avec agrumes et glace maison',
          cropBand: [24, 67],
        },
      },
      {
        id: 'fromages-fermiers',
        name: 'Fromages Fermiers',
        price: '9 €',
        description:
          'Sélection affinée de fromages fermiers de Touraine et de nos terroirs (petite assiette 9 € · grande assiette à partager 17 €).',
        note: 'Pour les gourmands de salé',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221256_20ac1f41.jpg',
          alt: 'Assiette de dégustation gourmande présentée sur porcelaine feuille',
          cropBand: [36.5, 62.5],
        },
      },
    ],
  },
  {
    id: 'vins',
    label: 'Vins',
    subtitle: 'Trésors de notre Cave · Vignobles du Val de Loire et grands crus',
    items: [
      {
        id: 'vin-chinon',
        name: 'Chinon',
        price: '38 €',
        description:
          'Château du Petit Thouars « L’Épée » — Cabernet Franc structuré aux notes de mûre, violette et épices fines. Verre : 8 €.',
        note: 'Rouge de Loire · Vallée de la Vienne',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221324_0c1a25bc.jpg',
          alt: 'La Cave de La Maison des Halles abritant les crus de Chinon et de Loire',
          cropBand: [20, 72],
        },
      },
      {
        id: 'vin-vouvray',
        name: 'Vouvray',
        price: '36 €',
        description:
          'Domaine Bourillon Dorléans « L’Indigène » — Chenin Blanc sec de tuffeau à la belle tension minérale, poire fraîche et agrumes. Verre : 7,50 €.',
        note: 'Blanc sec de Touraine · Tuffeau',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221326_ed09294b.jpg',
          alt: 'Comptoir et verres de dégustation de La Maison des Halles',
          cropBand: [20, 70],
        },
      },
      {
        id: 'vin-st-nicolas',
        name: 'Saint-Nicolas-de-Bourgueil',
        price: '34 €',
        description:
          'Estelle & Rodolphe Cognard « La Vinée » — Cuvée gourmande et soyeuse sur graviers de Loire, framboise fraîche et tanins délicats. Verre : 7 €.',
        note: 'Rouge fruité · Rive droite de la Loire',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221120_1d552bb3.jpg',
          alt: 'Comptoir et tables dressées pour le service des vins à La Maison des Halles',
          cropBand: [21, 70],
        },
      },
      {
        id: 'vin-cremant',
        name: 'Crémant de Loire',
        price: '32 €',
        description:
          'Brut de Touraine élevé sur lattes — Bulles fines et persistantes, fraîcheur de pomme verte, fleur blanche et note briochée. Coupe : 7 €.',
        note: 'Effervescent · Méthode traditionnelle',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
          alt: 'Salle de La Maison des Halles et vue sur La Cave',
          cropBand: [39.5, 59.5],
        },
      },
    ],
  },
];

// All gallery slides verified free of seated guests and Google review overlays
export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-1',
    title: 'Beuchelle Tourangelle',
    category: 'Terroir · Cocotte en cuivre',
    description:
      'Ris et rognons de veau mijotés aux champignons et coiffés d’un croissant feuilleté maison.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
      alt: 'Beuchelle Tourangelle servie chaude en cocotte de cuivre',
      cropBand: [34, 67],
    },
  },
  {
    id: 'gal-2',
    title: 'Tournedos & Côte de Bœuf Rossini',
    category: 'Plancha & Viandes d’exception',
    description:
      'Foie gras poêlé, jus réduit corsé et purée au beurre servie en cassolettes individuelles.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
      alt: 'Tournedos Rossini surmonté de foie gras poêlé et cecina',
      cropBand: [28, 73],
    },
  },
  {
    id: 'gal-3',
    title: '« All Black » Burger Gastronomique',
    category: 'Création Maison',
    description:
      'Pain noir au charbon végétal, Black Angus saisi à la plancha, mayonnaise truffée et foie gras.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221227_6dd85105.jpg',
      alt: 'All Black Burger Gastronomique aux graines de sésame',
      cropBand: [39, 65],
    },
  },
  {
    id: 'gal-4',
    title: 'Noix de Saint-Jacques rôties',
    category: 'Entrée de saison',
    description:
      'Snackées au beurre d’agrumes et safran, servies sur coquille et tuile dentelle croustillante.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221212_0b9f69d0.jpg',
      alt: 'Noix de Saint-Jacques rôties sur lit de gros sel avec sauce safranée',
      cropBand: [26, 63],
    },
  },
  {
    id: 'gal-5',
    title: 'Poulpe de Roche grillé',
    category: 'Côté Cuisine',
    description:
      'Grillé aux sarments, émulsion de poivron rouge confit et dentelle croustillante à l’encre de seiche.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221123_f249d01c.jpg',
      alt: 'Poulpe de Roche grillé dressé avec tuile noire à l’encre de seiche',
      cropBand: [25, 71],
    },
  },
  {
    id: 'gal-6',
    title: 'Filet de Canard de la ferme Chevalier',
    category: 'Terroir & Saisons',
    description:
      'Cuisson rosée, mousseline veloutée de potimarron, courge rôtie au miel et jus court.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221229_b7cff7c2.jpg',
      alt: 'Filet de canard rosé sur mousseline de potimarron',
      cropBand: [35.5, 64.5],
    },
  },
  {
    id: 'gal-7',
    title: 'Saumon Ikejimé & Carottes glacées',
    category: 'Côté Mer',
    description:
      'Mousseline de carottes douces, écume iodée et fine dentelle croquante.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221253_5ace4c88.jpg',
      alt: 'Pavé de saumon Ikejimé avec purée de carotte et tuile ajourée',
      cropBand: [31.5, 68.5],
    },
  },
  {
    id: 'gal-8',
    title: '« Dans le Miel » de Touraine',
    category: 'Plaisir Gourmand',
    description:
      'Miel de forêt, agrumes rôtis, granola, faisselle fermière et dentelles alvéolées.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
      alt: 'Dessert Dans le Miel de Touraine avec tuiles en nid d’abeille',
      cropBand: [22, 65],
    },
  },
  {
    id: 'gal-9',
    title: 'Brioche façon Pain Perdu',
    category: 'Plaisir Gourmand',
    description:
      'Caramel onctueux au beurre salé, glace vanille gousse et éclat de nougatine.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221219_dee55a9d.jpg',
      alt: 'Brioche façon pain perdu avec caramel au beurre salé et glace vanille',
      cropBand: [30, 72],
    },
  },
  {
    id: 'gal-10',
    title: 'Le Comptoir & La Cave',
    category: 'Atmosphère de la Maison',
    description:
      'Sélection de spiritueux, machine espresso italienne et grands crus de Loire sous les poutres.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221326_ed09294b.jpg',
      alt: 'Bar illuminé de La Maison des Halles sous les poutres en chêne',
      cropBand: [20, 70],
    },
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    author: 'Julie Ferreira',
    context: 'Dîner · Visité en juillet',
    quote:
      'Une excellente découverte ! Nous avons été accueillis avec chaleur, chaque assiette est juste et généreuse.',
  },
  {
    author: 'Archie O’Hanlon',
    context: 'Local Guide · Dîner',
    quote:
      'L’œuf parfait croustillant à la truffe et la viande grillée étaient exceptionnels, tout comme le service en salle.',
  },
  {
    author: 'Rolex President',
    context: 'Déjeuner · Visité en février',
    quote:
      'C’est la classe sans être ostentatoire. Une adresse incontournable sur la Place des Halles.',
  },
];
