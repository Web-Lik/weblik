/* ============================================================================
   WEB LIK — CONTENU (FR / AR)
   Tout le texte visible est ici, en { fr, ar }. Aucun fait n'est inventé :
   pas de clients, pas d'années d'expérience, pas de témoignages, pas de
   numéro de téléphone. Contact : contact@weblik.store.
   ========================================================================== */

export const SITE = {
  email: 'contact@weblik.store',
  mailto: 'mailto:contact@weblik.store',
  year: new Date().getFullYear(),
};

export const UI = {
  title: {
    fr: 'Web Lik — Studio web au Maroc · Sites vitrines et boutiques en ligne',
    ar: 'Web Lik — استوديو ويب في المغرب · مواقع تعريفية ومتاجر إلكترونية',
  },
  description: {
    fr: 'Web Lik est un studio web marocain. Nous faisons des sites vitrines et des boutiques en ligne avec commande WhatsApp. Trois sites sont en ligne : Food Outlaws, Niya Parfum et Dar Jellaba.',
    ar: 'Web Lik استوديو ويب مغربي. نصنع مواقع تعريفية ومتاجر إلكترونية مع الطلب عبر واتساب. ثلاثة مواقع متاحة الآن: Food Outlaws وNiya Parfum وDar Jellaba.',
  },
  skip: { fr: 'Aller au contenu', ar: 'انتقل إلى المحتوى' },
  brandAria: { fr: 'Web Lik — retour en haut de page', ar: 'Web Lik — العودة إلى أعلى الصفحة' },
  navAria: { fr: 'Navigation principale', ar: 'التنقل الرئيسي' },
  nav: [
    { href: '#travaux', label: { fr: 'Travaux', ar: 'أعمالنا' } },
    { href: '#services', label: { fr: 'Services', ar: 'الخدمات' } },
    { href: '#contact', label: { fr: 'Contact', ar: 'تواصل معنا' } },
  ],
  langAria: { fr: 'Choisir la langue', ar: 'اختيار اللغة' },
  menuOpen: { fr: 'Ouvrir le menu', ar: 'فتح القائمة' },
  menuClose: { fr: 'Fermer le menu', ar: 'إغلاق القائمة' },
  menuAria: { fr: 'Menu de navigation', ar: 'قائمة التنقل' },
  cta: { fr: 'Nous écrire', ar: 'راسلونا' },
  newTab: { fr: 'nouvel onglet', ar: 'نافذة جديدة' },
};

export const HERO = {
  label: { fr: 'Studio web · Maroc', ar: 'استوديو ويب · المغرب' },
  titleA: { fr: 'On fait des sites.', ar: 'نصنع المواقع.' },
  titleB: { fr: 'Rien d’autre.', ar: 'لا شيء غير ذلك.' },
  lead: {
    fr: 'Sites vitrines et boutiques en ligne pour les marques marocaines. Trois exemples sont déjà en ligne : ouvrez-les, cliquez, commandez.',
    ar: 'مواقع تعريفية ومتاجر إلكترونية للعلامات المغربية. ثلاثة نماذج متاحة الآن على الإنترنت: افتحوها، جرّبوها، واطلبوا منها.',
  },
  cta: { fr: 'Voir les travaux', ar: 'شاهد أعمالنا' },
  facts: [
    { fr: 'Sites vitrines & boutiques', ar: 'مواقع تعريفية ومتاجر' },
    { fr: 'Français · العربية', ar: 'الفرنسية · العربية' },
    { fr: 'Commande sur WhatsApp', ar: 'الطلب عبر واتساب' },
  ],
};

export const WORKS = {
  num: '01',
  label: { fr: 'Les travaux', ar: 'الأعمال' },
  title: { fr: 'Trois marques, trois sites en ligne.', ar: 'ثلاث علامات، ثلاثة مواقع على الإنترنت.' },
  intro: {
    fr: 'Chaque projet ci-dessous est un vrai site, en ligne aujourd’hui. Cliquez sur l’image ou sur « Voir le site ». Tout s’ouvre dans un nouvel onglet.',
    ar: 'كل مشروع أدناه موقع حقيقي متاح الآن. اضغطوا على الصورة أو على «زيارة الموقع»: كل شيء يُفتح في نافذة جديدة.',
  },
  link: { fr: 'Voir le site', ar: 'زيارة الموقع' },
};

/* Le projet le plus marquant d'abord. Les images sont de vraies captures
   des sites en ligne (Chromium, 1440 px de large). */
export const PROJECTS = [
  {
    id: 'food-outlaws',
    num: '01',
    name: 'Food Outlaws',
    tag: { fr: 'Restaurant', ar: 'مطعم' },
    brand: { fr: 'Restaurant street-food à Fès.', ar: 'مطعم أكل شارع في فاس.' },
    url: 'https://food-outlaws.vercel.app',
    display: 'food-outlaws.vercel.app',
    image: './images/food-outlaws.jpg',
    alt: {
      fr: 'Page d’accueil du site Food Outlaws : grand titre jaune sur fond noir, photo d’un burger et de frites, bouton « Commander sur WhatsApp ».',
      ar: 'الصفحة الرئيسية لموقع Food Outlaws: عنوان أصفر كبير على خلفية سوداء، صورة برغر وبطاطس مقلية، وزر «الطلب عبر واتساب».',
    },
    desc: {
      fr: 'Un site noir et jaune, à l’image du resto. La carte complète avec les prix en dirhams, les tacos de 450 g, les wraps et les sides. Le client choisit son équipe, El Bandido ou El Patron, puis sa commande part sur WhatsApp.',
      ar: 'موقع أسود وأصفر على صورة المطعم: القائمة كاملة بأسعارها بالدرهم، تاكوس 450 غرام، الراب والبطاطس. يختار الزبون فريقه، El Bandido أو El Patron، ثم ينطلق طلبه عبر واتساب.',
    },
    /* HTML de confiance (données statiques) : <bdi> isole les noms latins en arabe */
    features: [
      { fr: 'Carte complète, prix en dirhams', ar: 'قائمة كاملة بأسعار بالدرهم' },
      {
        fr: 'Duel <bdi>Team El Bandido</bdi> contre <bdi>Team El Patron</bdi>',
        ar: 'مبارزة <bdi>Team El Bandido</bdi> ضد <bdi>Team El Patron</bdi>',
      },
      { fr: 'Commande envoyée sur WhatsApp', ar: 'الطلب يُرسل عبر واتساب' },
    ],
  },
  {
    id: 'niya-parfum',
    num: '02',
    name: 'Niya Parfum',
    tag: { fr: 'Parfumerie', ar: 'عطور' },
    brand: { fr: 'Maison de parfum artisanale à Meknès.', ar: 'دار عطور تقليدية في مكناس.' },
    url: 'https://niya-parfum.vercel.app',
    display: 'niya-parfum.vercel.app',
    image: './images/niya-parfum.jpg',
    alt: {
      fr: 'Page d’accueil du site Niya Parfum : fond crème, flacon de parfum ambré dans la lumière, titre « L’intention devient parfum. ».',
      ar: 'الصفحة الرئيسية لموقع Niya Parfum: خلفية كريمية، قارورة عطر كهرمانية في الضوء، وعنوان «L’intention devient parfum.»',
    },
    desc: {
      fr: 'Un site clair, en français et en arabe, pour des parfums composés à la main. On y découvre les parfums, on remplit son panier, on compose un coffret découverte, ou on réserve l’atelier de parfum personnalisé sur WhatsApp.',
      ar: 'موقع هادئ بالفرنسية والعربية، لعطور تُركّب يدوياً. تتعرّفون على العطور، تملؤون السلة، تؤلّفون علبة اكتشاف، أو تحجزون ورشة العطر الخاص عبر واتساب.',
    },
    features: [
      { fr: 'Français et arabe, sens droite à gauche', ar: 'بالفرنسية والعربية، من اليمين إلى اليسار' },
      { fr: 'Panier et coffret découverte', ar: 'سلة مشتريات وعلبة اكتشاف' },
      { fr: 'Atelier personnalisé réservé sur WhatsApp', ar: 'ورشة العطر الخاص تُحجز عبر واتساب' },
    ],
  },
  {
    id: 'dar-jellaba',
    num: '03',
    name: 'Dar Jellaba',
    tag: { fr: 'Mode', ar: 'أزياء' },
    brand: { fr: 'Boutique de djellabas marocaines.', ar: 'متجر جلابات مغربية.' },
    url: 'https://dar-jellaba.vercel.app',
    display: 'dar-jellaba.vercel.app',
    image: './images/dar-jellaba.jpg',
    alt: {
      fr: 'Page d’accueil du site Dar Jellaba en arabe : femme en djellaba bleue sous une arche marocaine, grand titre blanc et or, bouton de commande WhatsApp.',
      ar: 'الصفحة الرئيسية لموقع Dar Jellaba بالعربية: امرأة بجلابة زرقاء تحت قوس مغربي، عنوان كبير بالأبيض والذهبي، وزر للطلب عبر واتساب.',
    },
    desc: {
      fr: 'Une boutique en ligne à l’allure d’un magazine : de grandes photos, des produits avec leurs prix, et un bouton WhatsApp pour commander. Le site parle arabe (de droite à gauche) et français.',
      ar: 'متجر إلكتروني بروح المجلة: صور كبيرة، ومنتجات بأسعارها، وزر واتساب للطلب. الموقع يتحدث العربية (من اليمين إلى اليسار) والفرنسية.',
    },
    features: [
      { fr: 'Arabe (droite à gauche) et français', ar: 'بالعربية (من اليمين إلى اليسار) والفرنسية' },
      { fr: 'Galerie produits avec prix', ar: 'معرض منتجات مع الأسعار' },
      { fr: 'Commande directe sur WhatsApp', ar: 'الطلب مباشرة عبر واتساب' },
    ],
  },
];

export const SERVICES = {
  num: '02',
  label: { fr: 'Les services', ar: 'الخدمات' },
  title: { fr: 'Ce qu’on construit.', ar: 'ما نبنيه.' },
  intro: {
    fr: 'On fait des sites, et seulement des sites. Pas de logos, pas de gestion de réseaux sociaux.',
    ar: 'نصنع مواقع، وفقط. لا شعارات، ولا إدارة لحسابات التواصل الاجتماعي.',
  },
  items: [
    {
      num: '01',
      title: { fr: 'Site vitrine', ar: 'موقع تعريفي' },
      text: {
        fr: 'Votre marque, vos produits, votre adresse et vos horaires. Un site rapide, lisible sur téléphone, qui donne envie de vous appeler ou de passer.',
        ar: 'علامتكم، منتجاتكم، عنوانكم وأوقات العمل. موقع سريع وواضح على الهاتف، يدفع الزائر إلى الاتصال بكم أو زيارتكم.',
      },
    },
    {
      num: '02',
      title: { fr: 'Boutique en ligne avec commande WhatsApp', ar: 'متجر إلكتروني مع الطلب عبر واتساب' },
      text: {
        fr: 'Vos produits avec leurs photos, leurs prix et leurs tailles. Le client remplit son panier, et la commande arrive dans votre WhatsApp, prête à confirmer.',
        ar: 'منتجاتكم بصورها وأسعارها ومقاساتها. يملأ الزبون سلته، ويصلكم الطلب مباشرة على واتساب، جاهزاً للتأكيد.',
      },
    },
    {
      num: '03',
      title: { fr: 'Refonte et site multilingue FR / AR', ar: 'إعادة التصميم وموقع متعدد اللغات FR / AR' },
      text: {
        fr: 'Un site qui a vieilli ? On le refait proprement. On passe aussi votre site en français et en arabe, avec le bon sens de lecture, de droite à gauche.',
        ar: 'موقعكم أصبح قديماً؟ نعيد بناءه من جديد. نحوّل موقعكم أيضاً إلى الفرنسية والعربية، باتجاه قراءة صحيح من اليمين إلى اليسار.',
      },
    },
  ],
};

export const PROCESS = {
  num: '03',
  label: { fr: 'Comment ça marche', ar: 'كيف نعمل' },
  title: { fr: 'Trois étapes, pas plus.', ar: 'ثلاث خطوات، لا أكثر.' },
  steps: [
    {
      num: '01',
      title: { fr: 'On parle de votre projet.', ar: 'نتحدث عن مشروعكم.' },
      text: {
        fr: 'Par mail ou de vive voix : votre marque, ce que vous vendez, et à qui.',
        ar: 'عبر البريد أو مباشرة: علامتكم، ما تبيعونه، ولمن.',
      },
    },
    {
      num: '02',
      title: { fr: 'On construit une première version.', ar: 'نبني نسخة أولى.' },
      text: {
        fr: 'Vous voyez le site en vrai, sur votre téléphone, et vous nous dites ce qu’il faut changer.',
        ar: 'ترون الموقع حقيقياً على هواتفكم، وتقولون لنا ما يجب تغييره.',
      },
    },
    {
      num: '03',
      title: { fr: 'On livre, et on vous montre comment le gérer.', ar: 'نُطلق الموقع ونعلّمكم كيف تديرونه.' },
      text: {
        fr: 'Le site passe en ligne. On vous explique comment modifier un prix, une photo, un texte.',
        ar: 'ينطلق الموقع على الإنترنت. نشرح لكم كيف تغيّرون سعراً أو صورة أو نصاً.',
      },
    },
  ],
};

export const CONTACT = {
  num: '04',
  label: { fr: 'Contact', ar: 'تواصل معنا' },
  titleA: { fr: 'Un site en tête ?', ar: 'لديكم موقع في بالكم؟' },
  titleB: { fr: 'Écrivez-nous.', ar: 'راسلونا.' },
  lead: {
    fr: 'Dites-nous ce que vous vendez, et à qui. On vous répond par mail.',
    ar: 'قولوا لنا ماذا تبيعون، ولمن. نجيبكم عبر البريد.',
  },
  note: {
    fr: 'Pas de formulaire, pas de robot : ce lien ouvre votre boîte mail.',
    ar: 'لا استمارة ولا روبوت: هذا الرابط يفتح بريدكم الإلكتروني.',
  },
  mailAria: {
    fr: 'Écrire à Web Lik : contact@weblik.store',
    ar: 'راسلوا Web Lik على contact@weblik.store',
  },
};

export const FOOTER = {
  country: { fr: 'Maroc', ar: 'المغرب' },
};
