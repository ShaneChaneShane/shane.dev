import faqs from '@data/fr/faqs.json';
import features from '@data/fr/features.json';
import pricing from '@data/fr/pricing.json';
import type { Copy } from './index';

/** French copy table. Must satisfy `Copy` (the shape of `./en.ts`). */
export const fr: Copy = {
  site: {
    description:
      'ScrewFast propose des outils matériels de premier ordre et des services de construction experts pour répondre à tous vos besoins de projet. Explorez notre offre et contactez notre équipe commerciale pour une qualité et une fiabilité supérieures.',
    descriptionShort:
      'ScrewFast propose des outils matériels de premier ordre et des services de construction experts pour répondre à tous vos besoins de projet.',
    ogTitle: 'ScrewFast : Outils matériels et services de construction',
    ogDescription:
      "Équipez vos projets avec les outils matériels de haute qualité et les services de construction experts de ScrewFast. Plébiscité par les leaders de l'industrie, ScrewFast allie simplicité, accessibilité et fiabilité. Découvrez la différence avec une conception centrée sur l'utilisateur et des outils de pointe. Commencez à explorer dès maintenant !",
  },

  layout: {
    skipToContent: 'Aller au contenu',
    changeLanguage: 'Changer de langue',
    toggleNavigation: 'Afficher la navigation',
    darkTheme: 'Activer le thème sombre',
    lightTheme: 'Activer le thème clair',
    toggleTheme: 'Changer de thème',
  },

  nav: {
    labels: {
      home: 'Accueil',
      products: 'Produits',
      blog: 'Blog',
      contact: 'Contact',
    },
    footer: {
      sectionTitles: {
        ecosystem: 'Écosystème',
        company: 'Société',
      },
      links: {
        documentation: 'Documentation',
        tools: 'Outils et Équipements',
        about: 'À propos de nous',
        blog: 'Blog',
        careers: 'Carrières',
        customers: 'Clients',
      },
      hiringBadge: 'On recrute !',
      stayUpToDate: 'Rester à jour',
      stayUpToDateContent:
        'Restez informé des derniers outils et des offres exclusives.',
      craftedBy: 'Fabriqué par',
      newsletterDemoMessage:
        'Merci ! (démo — branchez un service e-mail pour collecter de vrais abonnés.)',
    },
  },

  forms: {
    email: 'E-mail',
    emailPlaceholder: 'Entrez votre email',
    subscribe: "S'abonner",
    phone: 'Numéro de téléphone',
    demoFallbackMessage:
      "Démo uniquement — ce formulaire n'est pas connecté à un backend.",
  },

  share: {
    share: 'Partager',
    shareOn: (platform: string) => `Partager sur ${platform}`,
    copied: 'Copié',
    copyLink: 'Copier le lien',
  },

  banner: {
    dismiss: 'Fermer',
    region: "Bannière d'information",
  },

  blog: {
    readMore: 'Lire la suite',
    minRead: (minutes: number) => `${minutes} min de lecture`,
    relatedArticles: 'Articles connexes',
    wasHelpful: 'Cet article était-il utile?',
    yes: 'Oui',
    no: 'Non',
    ogSection: 'Blog',
  },

  insights: {
    readMore: 'Lire plus',
    tableOfContents: 'Table des matières :',
    ogSection: 'Perspectives',
  },

  products: {
    ogSection: 'Outils Matériels',
    tabs: 'Onglets',
  },

  notFound: {
    title: 'Page Non Trouvée',
    subTitle: "Oops, ce n'est pas l'outil que vous recherchiez!",
    content:
      "Ne laissez pas ce contretemps vous ralentir. Revenons à la construction de votre chef-d'œuvre.",
    goHome: "Page d'accueil",
    goBack: 'Retour',
  },

  home: {
    banner: 'Découvrez ScrewFast sur GitHub',
    hero: {
      title:
        'Équipez vos projets avec <span class="text-yellow-500 dark:text-yellow-400">ScrewFast</span>',
      subTitle:
        'Outils matériels de haute qualité et services de construction experts pour tous les besoins en projet.',
      primaryBtn: 'Commencez à explorer',
      secondaryBtn: "Contacter l'équipe commerciale",
      rating: '<span class="font-bold">4.8</span> / 5',
      reviews: 'À partir de plus de <span class="font-bold">12,8k</span> avis',
      imageAlt:
        'Pile de boîtes de produits ScrewFast contenant des outils matériels assortis',
    },
    clients: {
      title: "Faites confiance aux leaders de l'industrie",
      subTitle: "Découvrez la fiabilité choisie par les géants de l'industrie.",
    },
    featuresGeneral: {
      title: "Répondre aux exigences de l'industrie",
      subTitle:
        'Chez ScrewFast, nous relevons les défis uniques rencontrés dans les secteurs du matériel et de la construction. Des outils de pointe aux services experts, nous sommes déterminés à vous aider à surmonter les obstacles et à atteindre vos objectifs.',
      imageAlt: 'Produits ScrewFast dans des boîtes flottantes',
    },
    featuresNavs: {
      title:
        'Personnalisez les offres de <span class="text-yellow-500 dark:text-yellow-400">ScrewFast</span> pour répondre parfaitement à vos besoins en matériel et en construction.',
      tabs: {
        tools: {
          heading: 'Outils de pointe',
          content:
            "Optimisez vos projets avec les outils de pointe de ScrewFast. Faites l'expérience d'une efficacité accrue dans la gestion de la construction avec nos solutions automatisées sophistiquées.",
          alt: "Équipement lourd jaune et noir sur un champ d'herbe brune",
        },
        dashboard: {
          heading: 'Tableaux de bord intuitifs',
          content:
            'Naviguez facilement avec les tableaux de bord intuitifs de ScrewFast. Configurez et supervisez vos projets de manière transparente, avec des interfaces conviviales conçues pour une gestion efficace des flux de travail rapide et efficace.',
          alt: "Capture d'écran ou représentation graphique du tableau de bord intuitif",
        },
        features: {
          heading: 'Fonctionnalités robustes',
          content:
            'Minimisez la complexité, maximisez la productivité. Les fonctionnalités robustes de ScrewFast sont conçues pour rationaliser votre processus de construction, offrant des résultats qui se distinguent par leur excellence.',
          alt: "Structure métallique grise d'un bâtiment près d'une grue à tour pendant la journée",
        },
      },
    },
    testimonials: {
      title: 'Accélérez vos projets',
      subTitle:
        'Chez ScrewFast, nous assurons un démarrage rapide avec une configuration de compte instantanée. Découvrez la vitesse de la construction redéfinie.',
      quotes: [
        {
          content:
            "ScrewFast a considérablement augmenté l'efficacité de notre projet. La configuration a été instantanée et leurs temps de réponse rapides sont phénoménaux. Vraiment un changement de jeu dans le support matériel et de construction !",
          author: 'Samantha Ruiz',
          role: 'Directrice des opérations | ConstructIt Inc.',
        },
      ],
      statistics: [
        {
          count: '70k+',
          description:
            'clients équipés – des bricoleurs aux grandes entreprises de construction',
        },
        {
          count: '35%',
          description:
            "hausse de l'efficacité des projets avec les outils et services de ScrewFast",
        },
        {
          count: '15,3%',
          description:
            'réduction des coûts de maintenance rapportée par des clients à long terme',
        },
        {
          count: '2x',
          description:
            'assemblage plus rapide grâce à des solutions de fixation innovantes',
        },
      ],
    },
    faqTitle: 'Questions<br />fréquemment posées',
    heroAlt: {
      title: 'Construisons ensemble',
      subTitle:
        'ScrewFast est un modèle open source, méticuleusement conçu avec les frameworks Astro, Tailwind CSS et Preline UI.',
      btn: 'Continuer avec Github',
    },
  },

  contact: {
    title: 'Nous Contacter',
    metaDescription:
      "Vous avez des questions ou souhaitez discuter d'un projet ? Contactez-nous et élaborons ensemble la solution parfaite avec nos outils et services.",
    ogTitle: 'Nous Contacter | ScrewFast',
    heading: 'Contactez-nous',
    subTitle:
      "Vous avez des questions ou souhaitez discuter d'un projet ? Contactez-nous et laissons-nous élaborer la solution parfaite avec nos outils et services.",
    formTitle: 'Remplissez le formulaire ci-dessous',
    formSubTitle:
      'Nous vous répondrons dans un délai de 1 à 2 jours ouvrables.',
    firstName: 'Prénom',
    lastName: 'Nom',
    details: 'Détails',
    send: 'Envoyer un message',
    demoMessage:
      'Merci ! (Démo — branchez un endpoint pour recevoir de vrais messages.)',
    knowledgeHeading: 'Base de connaissances',
    knowledgeContent: 'Parcourez tous nos articles de base de connaissances.',
    knowledgeLink: 'Visiter les guides et tutoriels',
    faqHeading: 'FAQ',
    faqContent:
      'Explorez notre FAQ pour des réponses rapides et claires aux questions courantes.',
    faqLink: 'Visiter la FAQ',
    officeHeading: 'Visitez notre bureau',
    officeContent: 'ScrewFast UK',
    emailHeading: 'Contactez-nous par e-mail',
    emailContent: 'Préférez-vous le texte écrit ? Envoyez-nous un e-mail à',
  },

  blogIndex: {
    title: 'Blog',
    metaDescription:
      "Restez informé des dernières tendances et évolutions dans le secteur de la construction avec les analyses de l'équipe d'experts de ScrewFast.",
    ogTitle: "Blog de l'Industrie de la Construction | ScrewFast",
    heading: "Votre Passerelle vers l'Excellence en Construction",
    subTitle:
      'Explorez les dernières actualités, astuces et analyses de ScrewFast pour améliorer vos projets de construction. Des mises en avant de produits aux stratégies de gestion de projet, notre blog est votre ressource incontournable pour tout ce qui concerne les outils et la construction.',
    insightsHeading: 'Perspectives',
    insightsSubTitle:
      "Restez à jour avec les dernières tendances et évolutions de l'industrie de la construction grâce aux analyses de l'équipe d'experts de ScrewFast.",
    noPosts: 'Aucun article pour le moment. Revenez bientôt.',
    noInsights: 'Aucune perspective pour le moment. Revenez bientôt.',
  },

  productsIndex: {
    title: 'Produits',
    metaDescription:
      'Explorez la durabilité et la précision des outils ScrewFast, conçus aussi bien pour les professionnels que pour les passionnés.',
    ogTitle: 'Outils Matériels | ScrewFast',
    heading: 'Produits',
    subTitle:
      'Explorez la durabilité et la précision des outils ScrewFast, conçus aussi bien pour les professionnels que pour les amateurs. Chacun de nos produits est fabriqué avec précision et conçu pour durer, garantissant que vous disposez du bon outil pour chaque tâche.',
    customerStories: 'Histoires de clients',
    testimonials: {
      title: 'Ce que disent nos clients',
      quotes: [
        {
          content:
            "Depuis que nous avons adopté les outils matériels de ScrewFast, l'efficacité sur nos chantiers de construction a explosé. La durabilité des boulons hexagonaux et la précision des vis machine sont tout simplement inégalées. C'est rafraîchissant de travailler avec une entreprise qui comprend vraiment les exigences quotidiennes de l'industrie.",
          author: 'Jason Clark',
          role: 'Contremaître de chantier | TopBuild',
          avatarAlt: "Description de l'image",
        },
        {
          content:
            "En tant que designer d'intérieur, je suis toujours à la recherche de matériaux et d'outils de haute qualité qui m'aident à donner vie à mes visions. L'assortiment de vis mixtes de ScrewFast a révolutionné mes projets, offrant le mélange parfait de qualité et de variété. Le support client exceptionnel était la cerise sur le gâteau !",
          author: 'Maria Gonzalez',
          role: "Designer d'intérieur | Creative Spaces",
          avatarAlt: "Description de l'image",
        },
        {
          content:
            "Je suis menuisier professionnel depuis plus de 15 ans, et je peux sincèrement dire que les boulons et écrous à tarauder de ScrewFast sont parmi les meilleurs que j'ai utilisés. Ils adhèrent comme aucun autre, et j'ai une confiance totale dans chaque joint et élément. De plus, le service est impeccable - ils se soucient vraiment du succès de mon projet.",
          author: 'Richard Kim',
          role: 'Menuisier-Maître | WoodWright',
          avatarAlt: "Description de l'image",
        },
      ],
    },
    stats: {
      title: 'Pourquoi choisir ScrewFast ?',
      subTitle:
        'Transformez vos idées en résultats tangibles avec les outils ScrewFast. Que vous commenciez par un croquis sur un coin de table ou plongiez dans un projet de construction complet, nos outils sont conçus pour vous aider à construire en toute confiance.',
      benefits: [
        'Outils robustes et fiables pour des performances durables.',
        'Solutions innovantes adaptées aux besoins de construction modernes.',
        'Support client dédié au succès de votre projet.',
      ],
    },
  },

  data: { faqs, features, pricing },
};
