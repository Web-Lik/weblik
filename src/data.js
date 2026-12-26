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
    fr: 'Web Lik · Agence de design web à Fès · Sites vitrines',
    ar: 'Web Lik · وكالة تصميم مواقع في فاس · مواقع تعريفية',
  },
  description: {
    fr: 'Web Lik, agence de design web à Fès : sites vitrines, one-page et refontes, en français et en arabe. Cinq maquettes en ligne à visiter.',
    ar: 'Web Lik وكالة تصميم مواقع في فاس: مواقع تعريفية، صفحات واحدة وإعادة تصميم، بالفرنسية والعربية. خمسة نماذج متاحة للزيارة.',
  },
  skip: { fr: 'Aller au contenu', ar: 'انتقل إلى المحتوى' },
  brandAria: { fr: 'Web Lik, retour en haut de page', ar: 'Web Lik، العودة إلى أعلى الصفحة' },
  navAria: { fr: 'Navigation principale', ar: 'التنقل الرئيسي' },
  menuOpen: { fr: 'Ouvrir le menu', ar: 'فتح القائمة' },
  menuClose: { fr: 'Fermer le menu', ar: 'إغلاق القائمة' },
  menuAria: { fr: 'Menu de navigation', ar: 'قائمة التنقل' },
  menuSections: { fr: 'Sections', ar: 'الأقسام' },
  langAria: { fr: 'Choisir la langue', ar: 'اختيار اللغة' },
  langFr: { fr: 'Français', ar: 'الفرنسية' },
  langAr: { fr: 'العربية', ar: 'العربية' },
  cta: { fr: 'Démarrer un projet', ar: 'ابدأ مشروعك' },
  newTab: { fr: 'nouvel onglet', ar: 'نافذة جديدة' },
  stripLeft: { fr: 'Fès · Maroc', ar: 'فاس · المغرب' },
  stripRight: { fr: 'Sites web uniquement', ar: 'مواقع ويب فقط' },
  nav: [
    { href: '#maquettes', label: { fr: 'Maquettes', ar: 'النماذج' } },
    { href: '#services', label: { fr: "Ce qu'on fait", ar: 'خدماتنا' } },
    { href: '#methode', label: { fr: 'Méthode', ar: 'طريقتنا' } },
    { href: '#contact', label: { fr: 'Contact', ar: 'تواصل معنا' } },
  ],
};

export const HERO = {
  label: { fr: 'Agence web · Fès · Maroc', ar: 'وكالة ويب · فاس · المغرب' },
  aside: { fr: 'Cinq maquettes en ligne', ar: 'خمسة نماذج على الإنترنت' },
  title: {
    fr: ['Des sites web', 'qui font vendre.'],
    ar: ['مواقع ويب', 'تجعل الزوار يشترون.'],
  },
  lead: {
    fr: 'Web Lik dessine et développe des sites vitrines pour les entreprises marocaines. Un design soigné, un code rapide, et un site qui donne envie de vous contacter.',
    ar: 'تصمّم Web Lik وتطوّر مواقع تعريفية للمقاولات المغربية. تصميم متقن، كود سريع، وموقع يدفع الزائر إلى التواصل معكم.',
  },
  ctaPrimary: { fr: 'Démarrer un projet', ar: 'ابدأ مشروعك' },
  ctaSecondary: { fr: 'Voir les maquettes', ar: 'شاهد النماذج' },
  proof: [
    { fr: 'Sites vitrines', ar: 'مواقع تعريفية' },
    { fr: 'One-page', ar: 'صفحة واحدة' },
    { fr: 'Refonte', ar: 'إعادة تصميم' },
  ],
  montageAria: { fr: 'Trois sites conçus par Web Lik', ar: 'ثلاثة مواقع من تصميم Web Lik' },
  montageNote: { fr: 'Sites de démonstration', ar: 'مواقع تجريبية' },
};

export const WORKS = {
  num: '01',
  label: { fr: 'Nos maquettes', ar: 'نماذجنا' },
  title: {
    fr: ['Cinq sites en ligne,', 'à visiter.'],
    ar: ['خمسة مواقع على الإنترنت،', 'زوروها.'],
  },
  intro: {
    fr: 'Chaque maquette est un vrai site, en ligne aujourd’hui. Ouvrez-les sur votre téléphone : chaque lien mène au site réel, pas à une capture.',
    ar: 'كل نموذج موقع حقيقي متاح الآن. افتحوه على هواتفكم: كل رابط يؤدي إلى الموقع نفسه، لا إلى صورة.',
  },
  link: { fr: 'Voir le site', ar: 'زيارة الموقع' },
};

/* Le projet le plus marquant d'abord. Les images sont de vraies captures
   des sites en ligne (Chromium, 1440 px de large). `cap` est la légende
   affichée sur la capture dans le hero. */
export const PROJECTS = [
  {
    id: 'food-outlaws',
    num: '01',
    name: 'Food Outlaws',
    tag: { fr: 'Restaurant', ar: 'مطعم' },
    cap: { fr: 'Site restaurant · Food Outlaws', ar: 'موقع مطعم · Food Outlaws' },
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
    cap: { fr: 'Site parfumerie · Niya Parfum', ar: 'موقع عطور · Niya Parfum' },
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
  },  {
    id: 'dar-tin',
    num: '03',
    name: 'Dar Tin',
    tag: { fr: 'Poterie', ar: 'خزف' },
    cap: { fr: 'Site boutique · Dar Tin', ar: 'موقع متجر · Dar Tin' },
    brand: { fr: 'Atelier de poterie à Fès : une seule pièce, la tajine en grès émaillé.', ar: 'ورشة خزف في فاس: قطعة واحدة، هي الطاجين من الخزف الحجري المطلي.' },
    url: 'https://dar-tin.vercel.app',
    display: 'dar-tin.vercel.app',
    image: './images/dar-tin.jpg',
    alt: {
      fr: 'Page d’accueil du site Dar Tin : fond crème, grande tajine bleu de Fès sur un présentoir, titre « La tajine de Fès, en grès émaillé. », bouton « Commander sur WhatsApp ».',
      ar: 'الصفحة الرئيسية لموقع Dar Tin: خلفية كريمية، طاجين أزرق من فاس كبير على حامل، عنوان «La tajine de Fès, en grès émaillé.»، وزر «Commander sur WhatsApp».',
    },
    desc: {
      fr: 'Une boutique à défilement pour une seule pièce : la tajine en grès émaillé, tournée à la main à Fès, 690 DH, payée à la livraison en 48 h.',
      ar: 'متجر يعتمد على التمرير لقطعة واحدة: الطاجين من الخزف الحجري المطلي، يُشكَّل باليد في فاس، بـ 690 درهم، يُدفع عند التوصيل خلال 48 ساعة.',
    },
    features: [
      { fr: 'Le couvercle se lève au défilement, trois tailles : 690, 790 et 890 DH', ar: 'يرتفع الغطاء مع التمرير، وثلاثة أحجام: 690 و790 و890 درهماً' },
      { fr: 'Un seul lavis de couleur, puis le mur des quatre émaux', ar: 'لون واحد يكتسح الشاشة، ثم جدار الطلاءات الأربعة' },
      { fr: 'Reçu imprimé et commande envoyée sur WhatsApp', ar: 'وصل يُطبع وطلب يُرسل عبر واتساب' },
    ],
  },
  {
    id: 'kora-club',
    num: '04',
    name: 'KORA CLUB',
    tag: { fr: 'Sport', ar: 'رياضة' },
    cap: { fr: 'Site boutique · KORA CLUB', ar: 'موقع متجر · KORA CLUB' },
    brand: { fr: 'Boutique de maillots de foot à Fès.', ar: 'متجر قمصان كرة القدم في فاس.' },
    url: 'https://kora-club-web-lik.vercel.app',
    display: 'kora-club-web-lik.vercel.app',
    image: './images/kora-club.jpg',
    alt: {
      fr: 'Page d’accueil du site KORA CLUB : fond noir et vert citron, grand titre « DE 4 ANS À XXL », photos d’un enfant et d’un adulte en maillot vert citron.',
      ar: 'الصفحة الرئيسية لموقع KORA CLUB: خلفية سوداء وأخضر ليموني، عنوان كبير «DE 4 ANS À XXL»، وصور طفل ورجل بملابس رياضية باللون الأخضر الليموني.',
    },
    desc: {
      fr: 'Une boutique noire et vert citron pour les maillots de foot, de 4 ans à XXL.',
      ar: 'متجر أسود وأخضر ليموني لقمصان كرة القدم، من 4 سنوات إلى XXL.',
    },
    features: [
      { fr: 'Maillots où l’âge et la taille changent en fondu', ar: 'قمصان يتغيّر فيها السن والمقاس بتلاشي تدريجي' },
      { fr: 'Fenêtre produit avec 5 modèles', ar: 'نافذة المنتج تعرض 5 نماذج' },
      { fr: 'Français et arabe, sens droite à gauche', ar: 'بالفرنسية والعربية، من اليمين إلى اليسار' },
    ],
  },
  {
    id: 'dar-jellaba',
    num: '05',
    name: 'Dar Jellaba',
    tag: { fr: 'Mode', ar: 'أزياء' },
    cap: { fr: 'Site vitrine · Dar Jellaba', ar: 'موقع تعريفي · Dar Jellaba' },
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
  label: { fr: "Ce qu'on fait", ar: 'ما نقدّمه' },
  title: {
    fr: ['Des sites web,', "rien d'autre."],
    ar: ['مواقع ويب،', 'لا شيء غيرها.'],
  },
  intro: {
    fr: 'Pas de logo, pas de réseaux sociaux, pas de publicité. On fait une seule chose, et on la fait bien : votre site.',
    ar: 'لا شعارات، ولا إدارة لحسابات التواصل، ولا إعلانات. ننجز شيئاً واحداً ونتقنه: موقعكم.',
  },
  go: { fr: 'Parlons-en', ar: 'لنتحدث عن مشروعكم' },
  items: [
    {
      num: '01',
      opt: 'vitrine',
      title: { fr: 'Site vitrine', ar: 'موقع تعريفي' },
      text: {
        fr: 'Votre activité, vos produits, votre adresse. Un site clair qui présente l’essentiel et met le visiteur sur la bonne route.',
        ar: 'نشاطكم، منتجاتكم، عنوانكم. موقع واضح يعرض الأساسي ويوجّه الزائر إلى الخطوة التالية.',
      },
      tags: { fr: 'Présentation · Catalogue · Contact', ar: 'تعريف · منتجات · تواصل' },
    },
    {
      num: '02',
      opt: 'onepage',
      title: { fr: 'One-page', ar: 'صفحة واحدة' },
      text: {
        fr: 'Une seule page, bien construite : promesse, services, preuves, contact. Idéale pour lancer une activité ou une offre précise.',
        ar: 'صفحة واحدة مبنية بعناية: الوعد، الخدمات، الأدلة، والتواصل. مناسبة لإطلاق نشاط أو عرض محدد.',
      },
      tags: { fr: 'Une page · Sections claires · Contact', ar: 'صفحة واحدة · أقسام واضحة · تواصل' },
    },
    {
      num: '03',
      opt: 'refonte',
      title: { fr: 'Refonte de site', ar: 'إعادة تصميم الموقع' },
      text: {
        fr: 'Votre site a vieilli ou rame ? On garde le contenu utile, on refait le design, la structure et le code.',
        ar: 'موقعكم قديم أو بطيء؟ نحتفظ بالمحتوى المفيد ونعيد التصميم والبنية والكود.',
      },
      tags: { fr: 'Audit · Nouveau design · Migration', ar: 'تشخيص · تصميم جديد · نقل' },
    },
    {
      num: '04',
      opt: 'optimisation',
      title: { fr: 'Responsive', ar: 'تصميم متجاوب' },
      text: {
        fr: 'Pensé d’abord pour le téléphone. Chaque page reste lisible, rapide et facile à utiliser sur mobile, tablette et ordinateur.',
        ar: 'مصمّم للهاتف أولاً. كل صفحة تبقى واضحة وسريعة وسهلة الاستعمال على الهاتف واللوحة والحاسوب.',
      },
      tags: { fr: 'Mobile · Tablette · Bureau', ar: 'هاتف · لوحة · حاسوب' },
    },
    {
      num: '05',
      opt: 'optimisation',
      title: { fr: 'Performance', ar: 'الأداء' },
      text: {
        fr: 'Pages légères, images optimisées, code propre. Le site s’ouvre vite, même avec une connexion moyenne.',
        ar: 'صفحات خفيفة، صور محسّنة، كود نظيف. الموقع يفتح بسرعة حتى مع اتصال متوسط.',
      },
      tags: { fr: 'Vitesse · Images · Code', ar: 'سرعة · صور · كود' },
    },
    {
      num: '06',
      opt: 'optimisation',
      title: { fr: 'SEO de base', ar: 'أساسيات SEO' },
      text: {
        fr: 'Titres, descriptions, structure propre et fiche Google. Les bases pour être trouvé quand on cherche votre nom ou votre ville.',
        ar: 'عناوين، أوصاف، بنية سليمة وبطاقة Google. الأساسيات لتجدكم الناس عند البحث عن اسمكم أو مدينتكم.',
      },
      tags: { fr: 'Titres · Structure · Google', ar: 'عناوين · بنية · Google' },
    },
  ],
};

export const METRICS = {
  num: '03',
  label: { fr: 'Les chiffres', ar: 'الأرقام' },
  title: { fr: ['Web Lik', 'en chiffres.'], ar: ['Web Lik', 'بالأرقام.'] },
  intro: {
    fr: 'Quatre chiffres que l’on peut prouver. Aucun n’est arrondi.',
    ar: 'أربعة أرقام يمكن إثباتها. لا تقريب ولا أرقام للاستعراض.',
  },
  items: [
    {
      figure: '5',
      ltr: true,
      label: { fr: 'Maquettes en ligne', ar: 'نماذج على الإنترنت' },
      support: {
        fr: 'Food Outlaws · Niya Parfum · Dar Tin · KORA CLUB · Dar Jellaba',
        ar: 'Food Outlaws · Niya Parfum · Dar Tin · KORA CLUB · Dar Jellaba',
      },
    },
    {
      figure: '0',
      ltr: true,
      label: { fr: 'Logo, réseaux sociaux, pub', ar: 'شعارات، تواصل اجتماعي، إعلانات' },
      support: { fr: 'On ne vend que des sites web', ar: 'نبيع مواقع ويب فقط' },
    },
    {
      figure: 'FR · AR',
      ltr: true,
      label: { fr: 'Langues', ar: 'لغتان' },
      support: {
        fr: 'Français et arabe, RTL compris',
        ar: 'الفرنسية والعربية، مع اتجاه من اليمين إلى اليسار',
      },
    },
    {
      figure: '100%',
      ltr: true,
      label: { fr: 'Sur mesure', ar: 'تصميم خاص' },
      support: {
        fr: 'Design et code écrits pour chaque projet',
        ar: 'تصميم وكود يُكتبان لكل مشروع',
      },
    },
  ],
};

export const PROCESS = {
  num: '04',
  label: { fr: 'La méthode', ar: 'طريقتنا' },
  title: {
    fr: ['Quatre étapes,', 'sans détour.'],
    ar: ['أربع خطوات،', 'بلا تعقيد.'],
  },
  intro: {
    fr: 'Du premier échange à la mise en ligne, vous savez toujours où en est votre site.',
    ar: 'من أول حديث إلى الإطلاق، تعرفون دائماً أين وصل موقعكم.',
  },
  steps: [
    {
      num: '01',
      title: { fr: 'Brief', ar: 'الموجز' },
      text: {
        fr: 'On vous écoute : votre activité, vos clients, ce qui vous distingue. On fixe ensemble les pages, le contenu et les priorités.',
        ar: 'نستمع إليكم: نشاطكم، زبائنكم، وما يميّزكم. نحدّد معاً الصفحات والمحتوى والأولويات.',
      },
    },
    {
      num: '02',
      title: { fr: 'Maquette', ar: 'التصميم' },
      text: {
        fr: 'On dessine la page d’accueil et les pages clés. Vous voyez le design sur votre téléphone avant qu’une ligne de code soit écrite.',
        ar: 'نرسم الصفحة الرئيسية والصفحات الأساسية. ترون التصميم على هواتفكم قبل كتابة أي سطر كود.',
      },
    },
    {
      num: '03',
      title: { fr: 'Développement', ar: 'التطوير' },
      text: {
        fr: 'On code le site : rapide, responsive, propre. Chaque texte, image et bouton est à sa place.',
        ar: 'نبرمج الموقع: سريع، متجاوب، ونظيف. كل نص وصورة وزر في مكانه.',
      },
    },
    {
      num: '04',
      title: { fr: 'Mise en ligne', ar: 'الإطلاق' },
      text: {
        fr: 'On branche le domaine, on vérifie les formulaires et on teste sur plusieurs appareils. Votre site est en ligne, et on vous montre comment le faire vivre.',
        ar: 'نربط النطاق ونتحقق من الاستمارات ونختبر الموقع على عدة أجهزة. موقعكم على الإنترنت، ونشرح لكم كيف تديرونه.',
      },
    },
  ],
};

export const CONTACT = {
  num: '05',
  label: { fr: 'Démarrer un projet', ar: 'ابدأ مشروعك' },
  title: {
    fr: ['Parlez-nous', 'de votre projet.'],
    ar: ['حدّثونا', 'عن مشروعكم.'],
  },
  lead: {
    fr: 'Dites-nous ce que vous vendez, à qui, et ce que vous attendez de votre site. On vous répond par e-mail.',
    ar: 'قولوا لنا ماذا تبيعون، ولمن، وما تنتظرونه من موقعكم. نجيبكم عبر البريد الإلكتروني.',
  },
  mailAria: {
    fr: 'Écrire à Web Lik : contact@weblik.store',
    ar: 'راسلوا Web Lik على contact@weblik.store',
  },
  directNote: { fr: 'Fès, Maroc · Réponse par e-mail', ar: 'فاس، المغرب · الجواب عبر البريد الإلكتروني' },
  form: {
    name: { fr: 'Nom complet', ar: 'الاسم الكامل' },
    email: { fr: 'E-mail', ar: 'البريد الإلكتروني' },
    type: { fr: 'Type de projet', ar: 'نوع المشروع' },
    typePlaceholder: { fr: 'Choisir un type de projet', ar: 'اختاروا نوع المشروع' },
    typeOptions: [
      { opt: 'vitrine', value: 'Site vitrine', label: { fr: 'Site vitrine', ar: 'موقع تعريفي' } },
      { opt: 'onepage', value: 'One-page', label: { fr: 'One-page', ar: 'صفحة واحدة' } },
      { opt: 'refonte', value: 'Refonte de site', label: { fr: 'Refonte de site', ar: 'إعادة تصميم موقع' } },
      {
        opt: 'optimisation',
        value: 'Optimisation (vitesse, mobile, SEO)',
        label: { fr: 'Optimisation (vitesse, mobile, SEO)', ar: 'تحسين (السرعة، الهاتف، SEO)' },
      },
      { opt: 'autre', value: 'Autre', label: { fr: 'Autre / Je ne sais pas encore', ar: 'لا أعرف بعد' } },
    ],
    budget: { fr: 'Budget', ar: 'الميزانية' },
    optional: { fr: '(optionnel)', ar: '(اختياري)' },
    budgetPlaceholder: { fr: 'Choisir une fourchette', ar: 'اختاروا نطاق الميزانية' },
    budgetOptions: [
      { value: 'Moins de 5 000 DH', label: { fr: 'Moins de 5 000 DH', ar: 'أقل من 5 000 درهم' } },
      { value: '5 000–10 000 DH', label: { fr: '5 000–10 000 DH', ar: '5 000–10 000 درهم' } },
      { value: '10 000–20 000 DH', label: { fr: '10 000–20 000 DH', ar: '10 000–20 000 درهم' } },
      { value: '20 000+ DH', label: { fr: '20 000+ DH', ar: 'أكثر من 20 000 درهم' } },
    ],
    desc: { fr: 'Description', ar: 'الوصف' },
    descHint: {
      fr: 'Ce que vous vendez, à qui, et ce que vous attendez du site.',
      ar: 'ما الذي تبيعونه، ولمن، وما تنتظرونه من الموقع.',
    },
    submit: { fr: 'Envoyer le brief', ar: 'أرسل الطلب' },
    legal: {
      fr: 'En envoyant ce formulaire, vous acceptez que Web Lik vous réponde par e-mail au sujet de votre demande.',
      ar: 'بإرسال هذه الاستمارة، توافقون على أن يتواصل معكم Web Lik عبر البريد الإلكتروني بخصوص طلبكم.',
    },
    status: {
      fr: 'Merci. Votre logiciel de messagerie s’ouvre avec le brief pré-rempli. Si rien ne s’ouvre, écrivez-nous à contact@weblik.store.',
      ar: 'شكراً. يُفتح الآن برنامج البريد لديكم مع الطلب جاهزاً. إذا لم يُفتح، راسلونا على contact@weblik.store.',
    },
    errors: {
      name: { fr: 'Indiquez votre nom.', ar: 'اكتبوا اسمكم.' },
      email: { fr: 'Indiquez une adresse e-mail valide.', ar: 'اكتبوا بريداً إلكترونياً صحيحاً.' },
      type: { fr: 'Choisissez un type de projet.', ar: 'اختاروا نوع المشروع.' },
      desc: {
        fr: 'Décrivez votre projet en quelques mots (20 caractères minimum).',
        ar: 'صِفوا مشروعكم في بضع كلمات (20 حرفاً على الأقل).',
      },
    },
  },
};

export const FOOTER = {
  desc: {
    fr: 'Agence de design web à Fès. Des sites vitrines, one-page et refontes, en français et en arabe.',
    ar: 'وكالة تصميم مواقع في فاس. مواقع تعريفية، صفحات واحدة وإعادة تصميم، بالفرنسية والعربية.',
  },
  colServices: { fr: 'Services', ar: 'الخدمات' },
  colAgency: { fr: 'Agence', ar: 'الوكالة' },
  colContact: { fr: 'Contact', ar: 'تواصل' },
  contactNote: { fr: 'Réponse par e-mail', ar: 'الجواب عبر البريد الإلكتروني' },
  agencyLinks: [
    { href: '#maquettes', label: { fr: 'Maquettes', ar: 'النماذج' } },
    { href: '#services', label: { fr: "Ce qu'on fait", ar: 'خدماتنا' } },
    { href: '#chiffres', label: { fr: 'Chiffres', ar: 'الأرقام' } },
    { href: '#methode', label: { fr: 'Méthode', ar: 'طريقتنا' } },
    { href: '#contact', label: { fr: 'Contact', ar: 'تواصل معنا' } },
  ],
  copyright: { fr: 'Tous droits réservés.', ar: 'جميع الحقوق محفوظة.' },
  bottomRight: { fr: 'Fès · Maroc', ar: 'فاس · المغرب' },
};
