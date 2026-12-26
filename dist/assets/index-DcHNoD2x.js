(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function s(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(i){if(i.ep)return;i.ep=!0;const l=s(i);fetch(i.href,l)}})();const j="weblik-lang";let f="fr";function z(){try{const e=localStorage.getItem(j);f=e==="fr"||e==="ar"?e:"fr"}catch{f="fr"}return T(),f}function K(){return f}function T(){const e=document.documentElement;e.lang=f,e.dir=f==="ar"?"rtl":"ltr"}function a(e){return e==null?"":typeof e=="string"?e:e[f]??e.fr??""}function J(e){if(e!=="ar"&&e!=="fr"||e===f)return!1;f=e;try{localStorage.setItem(j,f)}catch{}return T(),!0}const v={email:"contact@weblik.store",mailto:"mailto:contact@weblik.store",year:new Date().getFullYear()},o={title:{fr:"Web Lik · Agence de design web à Fès · Sites vitrines",ar:"Web Lik · وكالة تصميم مواقع في فاس · مواقع تعريفية"},description:{fr:"Web Lik, agence de design web à Fès : sites vitrines, one-page et refontes, en français et en arabe. Cinq maquettes en ligne à visiter.",ar:"Web Lik وكالة تصميم مواقع في فاس: مواقع تعريفية، صفحات واحدة وإعادة تصميم، بالفرنسية والعربية. خمسة نماذج متاحة للزيارة."},skip:{fr:"Aller au contenu",ar:"انتقل إلى المحتوى"},brandAria:{fr:"Web Lik, retour en haut de page",ar:"Web Lik، العودة إلى أعلى الصفحة"},navAria:{fr:"Navigation principale",ar:"التنقل الرئيسي"},menuOpen:{fr:"Ouvrir le menu",ar:"فتح القائمة"},menuClose:{fr:"Fermer le menu",ar:"إغلاق القائمة"},menuAria:{fr:"Menu de navigation",ar:"قائمة التنقل"},menuSections:{fr:"Sections",ar:"الأقسام"},langAria:{fr:"Choisir la langue",ar:"اختيار اللغة"},langFr:{fr:"Français",ar:"الفرنسية"},langAr:{fr:"العربية",ar:"العربية"},cta:{fr:"Démarrer un projet",ar:"ابدأ مشروعك"},newTab:{fr:"nouvel onglet",ar:"نافذة جديدة"},stripLeft:{fr:"Fès · Maroc",ar:"فاس · المغرب"},stripRight:{fr:"Sites web uniquement",ar:"مواقع ويب فقط"},nav:[{href:"#maquettes",label:{fr:"Maquettes",ar:"النماذج"}},{href:"#services",label:{fr:"Ce qu'on fait",ar:"خدماتنا"}},{href:"#methode",label:{fr:"Méthode",ar:"طريقتنا"}},{href:"#contact",label:{fr:"Contact",ar:"تواصل معنا"}}]},p={label:{fr:"Agence web · Fès · Maroc",ar:"وكالة ويب · فاس · المغرب"},aside:{fr:"Cinq maquettes en ligne",ar:"خمسة نماذج على الإنترنت"},title:{fr:["Des sites web","qui font vendre."],ar:["مواقع ويب","تجعل الزوار يشترون."]},lead:{fr:"Web Lik dessine et développe des sites vitrines pour les entreprises marocaines. Un design soigné, un code rapide, et un site qui donne envie de vous contacter.",ar:"تصمّم Web Lik وتطوّر مواقع تعريفية للمقاولات المغربية. تصميم متقن، كود سريع، وموقع يدفع الزائر إلى التواصل معكم."},ctaPrimary:{fr:"Démarrer un projet",ar:"ابدأ مشروعك"},ctaSecondary:{fr:"Voir les maquettes",ar:"شاهد النماذج"},proof:[{fr:"Sites vitrines",ar:"مواقع تعريفية"},{fr:"One-page",ar:"صفحة واحدة"},{fr:"Refonte",ar:"إعادة تصميم"}],montageAria:{fr:"Trois sites conçus par Web Lik",ar:"ثلاثة مواقع من تصميم Web Lik"},montageNote:{fr:"Sites de démonstration",ar:"مواقع تجريبية"}},L={num:"01",label:{fr:"Nos maquettes",ar:"نماذجنا"},title:{fr:["Cinq sites en ligne,","à visiter."],ar:["خمسة مواقع على الإنترنت،","زوروها."]},intro:{fr:"Chaque maquette est un vrai site, en ligne aujourd’hui. Ouvrez-les sur votre téléphone : chaque lien mène au site réel, pas à une capture.",ar:"كل نموذج موقع حقيقي متاح الآن. افتحوه على هواتفكم: كل رابط يؤدي إلى الموقع نفسه، لا إلى صورة."},link:{fr:"Voir le site",ar:"زيارة الموقع"}},W=[{id:"food-outlaws",num:"01",name:"Food Outlaws",tag:{fr:"Restaurant",ar:"مطعم"},cap:{fr:"Site restaurant · Food Outlaws",ar:"موقع مطعم · Food Outlaws"},brand:{fr:"Restaurant street-food à Fès.",ar:"مطعم أكل شارع في فاس."},url:"https://food-outlaws.vercel.app",display:"food-outlaws.vercel.app",image:"./images/food-outlaws.jpg",alt:{fr:"Page d’accueil du site Food Outlaws : grand titre jaune sur fond noir, photo d’un burger et de frites, bouton « Commander sur WhatsApp ».",ar:"الصفحة الرئيسية لموقع Food Outlaws: عنوان أصفر كبير على خلفية سوداء، صورة برغر وبطاطس مقلية، وزر «الطلب عبر واتساب»."},desc:{fr:"Un site noir et jaune, à l’image du resto. La carte complète avec les prix en dirhams, les tacos de 450 g, les wraps et les sides. Le client choisit son équipe, El Bandido ou El Patron, puis sa commande part sur WhatsApp.",ar:"موقع أسود وأصفر على صورة المطعم: القائمة كاملة بأسعارها بالدرهم، تاكوس 450 غرام، الراب والبطاطس. يختار الزبون فريقه، El Bandido أو El Patron، ثم ينطلق طلبه عبر واتساب."},features:[{fr:"Carte complète, prix en dirhams",ar:"قائمة كاملة بأسعار بالدرهم"},{fr:"Duel <bdi>Team El Bandido</bdi> contre <bdi>Team El Patron</bdi>",ar:"مبارزة <bdi>Team El Bandido</bdi> ضد <bdi>Team El Patron</bdi>"},{fr:"Commande envoyée sur WhatsApp",ar:"الطلب يُرسل عبر واتساب"}]},{id:"niya-parfum",num:"02",name:"Niya Parfum",tag:{fr:"Parfumerie",ar:"عطور"},cap:{fr:"Site parfumerie · Niya Parfum",ar:"موقع عطور · Niya Parfum"},brand:{fr:"Maison de parfum artisanale à Meknès.",ar:"دار عطور تقليدية في مكناس."},url:"https://niya-parfum.vercel.app",display:"niya-parfum.vercel.app",image:"./images/niya-parfum.jpg",alt:{fr:"Page d’accueil du site Niya Parfum : fond crème, flacon de parfum ambré dans la lumière, titre « L’intention devient parfum. ».",ar:"الصفحة الرئيسية لموقع Niya Parfum: خلفية كريمية، قارورة عطر كهرمانية في الضوء، وعنوان «L’intention devient parfum.»"},desc:{fr:"Un site clair, en français et en arabe, pour des parfums composés à la main. On y découvre les parfums, on remplit son panier, on compose un coffret découverte, ou on réserve l’atelier de parfum personnalisé sur WhatsApp.",ar:"موقع هادئ بالفرنسية والعربية، لعطور تُركّب يدوياً. تتعرّفون على العطور، تملؤون السلة، تؤلّفون علبة اكتشاف، أو تحجزون ورشة العطر الخاص عبر واتساب."},features:[{fr:"Français et arabe, sens droite à gauche",ar:"بالفرنسية والعربية، من اليمين إلى اليسار"},{fr:"Panier et coffret découverte",ar:"سلة مشتريات وعلبة اكتشاف"},{fr:"Atelier personnalisé réservé sur WhatsApp",ar:"ورشة العطر الخاص تُحجز عبر واتساب"}]},{id:"dar-tin",num:"03",name:"Dar Tin",tag:{fr:"Poterie",ar:"خزف"},cap:{fr:"Site boutique · Dar Tin",ar:"موقع متجر · Dar Tin"},brand:{fr:"Atelier de poterie à Fès : une seule pièce, la tajine en grès émaillé.",ar:"ورشة خزف في فاس: قطعة واحدة، هي الطاجين من الخزف الحجري المطلي."},url:"https://dar-tin.vercel.app",display:"dar-tin.vercel.app",image:"./images/dar-tin.jpg",alt:{fr:"Page d’accueil du site Dar Tin : fond crème, grande tajine bleu de Fès sur un présentoir, titre « La tajine de Fès, en grès émaillé. », bouton « Commander sur WhatsApp ».",ar:"الصفحة الرئيسية لموقع Dar Tin: خلفية كريمية، طاجين أزرق من فاس كبير على حامل، عنوان «La tajine de Fès, en grès émaillé.»، وزر «Commander sur WhatsApp»."},desc:{fr:"Une boutique à défilement pour une seule pièce : la tajine en grès émaillé, tournée à la main à Fès, 690 DH, payée à la livraison en 48 h.",ar:"متجر يعتمد على التمرير لقطعة واحدة: الطاجين من الخزف الحجري المطلي، يُشكَّل باليد في فاس، بـ 690 درهم، يُدفع عند التوصيل خلال 48 ساعة."},features:[{fr:"Le couvercle se lève au défilement, trois tailles : 690, 790 et 890 DH",ar:"يرتفع الغطاء مع التمرير، وثلاثة أحجام: 690 و790 و890 درهماً"},{fr:"Un seul lavis de couleur, puis le mur des quatre émaux",ar:"لون واحد يكتسح الشاشة، ثم جدار الطلاءات الأربعة"},{fr:"Reçu imprimé et commande envoyée sur WhatsApp",ar:"وصل يُطبع وطلب يُرسل عبر واتساب"}]},{id:"kora-club",num:"04",name:"KORA CLUB",tag:{fr:"Sport",ar:"رياضة"},cap:{fr:"Site boutique · KORA CLUB",ar:"موقع متجر · KORA CLUB"},brand:{fr:"Boutique de maillots de foot à Fès.",ar:"متجر قمصان كرة القدم في فاس."},url:"https://kora-club-web-lik.vercel.app",display:"kora-club-web-lik.vercel.app",image:"./images/kora-club.jpg",alt:{fr:"Page d’accueil du site KORA CLUB : fond noir et vert citron, grand titre « DE 4 ANS À XXL », photos d’un enfant et d’un adulte en maillot vert citron.",ar:"الصفحة الرئيسية لموقع KORA CLUB: خلفية سوداء وأخضر ليموني، عنوان كبير «DE 4 ANS À XXL»، وصور طفل ورجل بملابس رياضية باللون الأخضر الليموني."},desc:{fr:"Une boutique noire et vert citron pour les maillots de foot, de 4 ans à XXL.",ar:"متجر أسود وأخضر ليموني لقمصان كرة القدم، من 4 سنوات إلى XXL."},features:[{fr:"Maillots où l’âge et la taille changent en fondu",ar:"قمصان يتغيّر فيها السن والمقاس بتلاشي تدريجي"},{fr:"Fenêtre produit avec 5 modèles",ar:"نافذة المنتج تعرض 5 نماذج"},{fr:"Français et arabe, sens droite à gauche",ar:"بالفرنسية والعربية، من اليمين إلى اليسار"}]},{id:"dar-jellaba",num:"05",name:"Dar Jellaba",tag:{fr:"Mode",ar:"أزياء"},cap:{fr:"Site vitrine · Dar Jellaba",ar:"موقع تعريفي · Dar Jellaba"},brand:{fr:"Boutique de djellabas marocaines.",ar:"متجر جلابات مغربية."},url:"https://dar-jellaba.vercel.app",display:"dar-jellaba.vercel.app",image:"./images/dar-jellaba.jpg",alt:{fr:"Page d’accueil du site Dar Jellaba en arabe : femme en djellaba bleue sous une arche marocaine, grand titre blanc et or, bouton de commande WhatsApp.",ar:"الصفحة الرئيسية لموقع Dar Jellaba بالعربية: امرأة بجلابة زرقاء تحت قوس مغربي، عنوان كبير بالأبيض والذهبي، وزر للطلب عبر واتساب."},desc:{fr:"Une boutique en ligne à l’allure d’un magazine : de grandes photos, des produits avec leurs prix, et un bouton WhatsApp pour commander. Le site parle arabe (de droite à gauche) et français.",ar:"متجر إلكتروني بروح المجلة: صور كبيرة، ومنتجات بأسعارها، وزر واتساب للطلب. الموقع يتحدث العربية (من اليمين إلى اليسار) والفرنسية."},features:[{fr:"Arabe (droite à gauche) et français",ar:"بالعربية (من اليمين إلى اليسار) والفرنسية"},{fr:"Galerie produits avec prix",ar:"معرض منتجات مع الأسعار"},{fr:"Commande directe sur WhatsApp",ar:"الطلب مباشرة عبر واتساب"}]}],y={num:"02",label:{fr:"Ce qu'on fait",ar:"ما نقدّمه"},title:{fr:["Des sites web,","rien d'autre."],ar:["مواقع ويب،","لا شيء غيرها."]},intro:{fr:"Pas de logo, pas de réseaux sociaux, pas de publicité. On fait une seule chose, et on la fait bien : votre site.",ar:"لا شعارات، ولا إدارة لحسابات التواصل، ولا إعلانات. ننجز شيئاً واحداً ونتقنه: موقعكم."},go:{fr:"Parlons-en",ar:"لنتحدث عن مشروعكم"},items:[{num:"01",opt:"vitrine",title:{fr:"Site vitrine",ar:"موقع تعريفي"},text:{fr:"Votre activité, vos produits, votre adresse. Un site clair qui présente l’essentiel et met le visiteur sur la bonne route.",ar:"نشاطكم، منتجاتكم، عنوانكم. موقع واضح يعرض الأساسي ويوجّه الزائر إلى الخطوة التالية."},tags:{fr:"Présentation · Catalogue · Contact",ar:"تعريف · منتجات · تواصل"}},{num:"02",opt:"onepage",title:{fr:"One-page",ar:"صفحة واحدة"},text:{fr:"Une seule page, bien construite : promesse, services, preuves, contact. Idéale pour lancer une activité ou une offre précise.",ar:"صفحة واحدة مبنية بعناية: الوعد، الخدمات، الأدلة، والتواصل. مناسبة لإطلاق نشاط أو عرض محدد."},tags:{fr:"Une page · Sections claires · Contact",ar:"صفحة واحدة · أقسام واضحة · تواصل"}},{num:"03",opt:"refonte",title:{fr:"Refonte de site",ar:"إعادة تصميم الموقع"},text:{fr:"Votre site a vieilli ou rame ? On garde le contenu utile, on refait le design, la structure et le code.",ar:"موقعكم قديم أو بطيء؟ نحتفظ بالمحتوى المفيد ونعيد التصميم والبنية والكود."},tags:{fr:"Audit · Nouveau design · Migration",ar:"تشخيص · تصميم جديد · نقل"}},{num:"04",opt:"optimisation",title:{fr:"Responsive",ar:"تصميم متجاوب"},text:{fr:"Pensé d’abord pour le téléphone. Chaque page reste lisible, rapide et facile à utiliser sur mobile, tablette et ordinateur.",ar:"مصمّم للهاتف أولاً. كل صفحة تبقى واضحة وسريعة وسهلة الاستعمال على الهاتف واللوحة والحاسوب."},tags:{fr:"Mobile · Tablette · Bureau",ar:"هاتف · لوحة · حاسوب"}},{num:"05",opt:"optimisation",title:{fr:"Performance",ar:"الأداء"},text:{fr:"Pages légères, images optimisées, code propre. Le site s’ouvre vite, même avec une connexion moyenne.",ar:"صفحات خفيفة، صور محسّنة، كود نظيف. الموقع يفتح بسرعة حتى مع اتصال متوسط."},tags:{fr:"Vitesse · Images · Code",ar:"سرعة · صور · كود"}},{num:"06",opt:"optimisation",title:{fr:"SEO de base",ar:"أساسيات SEO"},text:{fr:"Titres, descriptions, structure propre et fiche Google. Les bases pour être trouvé quand on cherche votre nom ou votre ville.",ar:"عناوين، أوصاف، بنية سليمة وبطاقة Google. الأساسيات لتجدكم الناس عند البحث عن اسمكم أو مدينتكم."},tags:{fr:"Titres · Structure · Google",ar:"عناوين · بنية · Google"}}]},P={num:"03",label:{fr:"Les chiffres",ar:"الأرقام"},title:{fr:["Web Lik","en chiffres."],ar:["Web Lik","بالأرقام."]},intro:{fr:"Quatre chiffres que l’on peut prouver. Aucun n’est arrondi.",ar:"أربعة أرقام يمكن إثباتها. لا تقريب ولا أرقام للاستعراض."},items:[{figure:"5",ltr:!0,label:{fr:"Maquettes en ligne",ar:"نماذج على الإنترنت"},support:{fr:"Food Outlaws · Niya Parfum · Dar Tin · KORA CLUB · Dar Jellaba",ar:"Food Outlaws · Niya Parfum · Dar Tin · KORA CLUB · Dar Jellaba"}},{figure:"0",ltr:!0,label:{fr:"Logo, réseaux sociaux, pub",ar:"شعارات، تواصل اجتماعي، إعلانات"},support:{fr:"On ne vend que des sites web",ar:"نبيع مواقع ويب فقط"}},{figure:"FR · AR",ltr:!0,label:{fr:"Langues",ar:"لغتان"},support:{fr:"Français et arabe, RTL compris",ar:"الفرنسية والعربية، مع اتجاه من اليمين إلى اليسار"}},{figure:"100%",ltr:!0,label:{fr:"Sur mesure",ar:"تصميم خاص"},support:{fr:"Design et code écrits pour chaque projet",ar:"تصميم وكود يُكتبان لكل مشروع"}}]},R={num:"04",label:{fr:"La méthode",ar:"طريقتنا"},title:{fr:["Quatre étapes,","sans détour."],ar:["أربع خطوات،","بلا تعقيد."]},intro:{fr:"Du premier échange à la mise en ligne, vous savez toujours où en est votre site.",ar:"من أول حديث إلى الإطلاق، تعرفون دائماً أين وصل موقعكم."},steps:[{num:"01",title:{fr:"Brief",ar:"الموجز"},text:{fr:"On vous écoute : votre activité, vos clients, ce qui vous distingue. On fixe ensemble les pages, le contenu et les priorités.",ar:"نستمع إليكم: نشاطكم، زبائنكم، وما يميّزكم. نحدّد معاً الصفحات والمحتوى والأولويات."}},{num:"02",title:{fr:"Maquette",ar:"التصميم"},text:{fr:"On dessine la page d’accueil et les pages clés. Vous voyez le design sur votre téléphone avant qu’une ligne de code soit écrite.",ar:"نرسم الصفحة الرئيسية والصفحات الأساسية. ترون التصميم على هواتفكم قبل كتابة أي سطر كود."}},{num:"03",title:{fr:"Développement",ar:"التطوير"},text:{fr:"On code le site : rapide, responsive, propre. Chaque texte, image et bouton est à sa place.",ar:"نبرمج الموقع: سريع، متجاوب، ونظيف. كل نص وصورة وزر في مكانه."}},{num:"04",title:{fr:"Mise en ligne",ar:"الإطلاق"},text:{fr:"On branche le domaine, on vérifie les formulaires et on teste sur plusieurs appareils. Votre site est en ligne, et on vous montre comment le faire vivre.",ar:"نربط النطاق ونتحقق من الاستمارات ونختبر الموقع على عدة أجهزة. موقعكم على الإنترنت، ونشرح لكم كيف تديرونه."}}]},c={label:{fr:"Démarrer un projet",ar:"ابدأ مشروعك"},title:{fr:["Parlez-nous","de votre projet."],ar:["حدّثونا","عن مشروعكم."]},lead:{fr:"Dites-nous ce que vous vendez, à qui, et ce que vous attendez de votre site. On vous répond par e-mail.",ar:"قولوا لنا ماذا تبيعون، ولمن، وما تنتظرونه من موقعكم. نجيبكم عبر البريد الإلكتروني."},mailAria:{fr:"Écrire à Web Lik : contact@weblik.store",ar:"راسلوا Web Lik على contact@weblik.store"},directNote:{fr:"Fès, Maroc · Réponse par e-mail",ar:"فاس، المغرب · الجواب عبر البريد الإلكتروني"},form:{name:{fr:"Nom complet",ar:"الاسم الكامل"},email:{fr:"E-mail",ar:"البريد الإلكتروني"},type:{fr:"Type de projet",ar:"نوع المشروع"},typePlaceholder:{fr:"Choisir un type de projet",ar:"اختاروا نوع المشروع"},typeOptions:[{opt:"vitrine",value:"Site vitrine",label:{fr:"Site vitrine",ar:"موقع تعريفي"}},{opt:"onepage",value:"One-page",label:{fr:"One-page",ar:"صفحة واحدة"}},{opt:"refonte",value:"Refonte de site",label:{fr:"Refonte de site",ar:"إعادة تصميم موقع"}},{opt:"optimisation",value:"Optimisation (vitesse, mobile, SEO)",label:{fr:"Optimisation (vitesse, mobile, SEO)",ar:"تحسين (السرعة، الهاتف، SEO)"}},{opt:"autre",value:"Autre",label:{fr:"Autre / Je ne sais pas encore",ar:"لا أعرف بعد"}}],budget:{fr:"Budget",ar:"الميزانية"},optional:{fr:"(optionnel)",ar:"(اختياري)"},budgetPlaceholder:{fr:"Choisir une fourchette",ar:"اختاروا نطاق الميزانية"},budgetOptions:[{value:"Moins de 5 000 DH",label:{fr:"Moins de 5 000 DH",ar:"أقل من 5 000 درهم"}},{value:"5 000–10 000 DH",label:{fr:"5 000–10 000 DH",ar:"5 000–10 000 درهم"}},{value:"10 000–20 000 DH",label:{fr:"10 000–20 000 DH",ar:"10 000–20 000 درهم"}},{value:"20 000+ DH",label:{fr:"20 000+ DH",ar:"أكثر من 20 000 درهم"}}],desc:{fr:"Description",ar:"الوصف"},descHint:{fr:"Ce que vous vendez, à qui, et ce que vous attendez du site.",ar:"ما الذي تبيعونه، ولمن، وما تنتظرونه من الموقع."},submit:{fr:"Envoyer le brief",ar:"أرسل الطلب"},legal:{fr:"En envoyant ce formulaire, vous acceptez que Web Lik vous réponde par e-mail au sujet de votre demande.",ar:"بإرسال هذه الاستمارة، توافقون على أن يتواصل معكم Web Lik عبر البريد الإلكتروني بخصوص طلبكم."},status:{fr:"Merci. Votre logiciel de messagerie s’ouvre avec le brief pré-rempli. Si rien ne s’ouvre, écrivez-nous à contact@weblik.store.",ar:"شكراً. يُفتح الآن برنامج البريد لديكم مع الطلب جاهزاً. إذا لم يُفتح، راسلونا على contact@weblik.store."},errors:{name:{fr:"Indiquez votre nom.",ar:"اكتبوا اسمكم."},email:{fr:"Indiquez une adresse e-mail valide.",ar:"اكتبوا بريداً إلكترونياً صحيحاً."},type:{fr:"Choisissez un type de projet.",ar:"اختاروا نوع المشروع."},desc:{fr:"Décrivez votre projet en quelques mots (20 caractères minimum).",ar:"صِفوا مشروعكم في بضع كلمات (20 حرفاً على الأقل)."}}}},m={desc:{fr:"Agence de design web à Fès. Des sites vitrines, one-page et refontes, en français et en arabe.",ar:"وكالة تصميم مواقع في فاس. مواقع تعريفية، صفحات واحدة وإعادة تصميم، بالفرنسية والعربية."},colServices:{fr:"Services",ar:"الخدمات"},colAgency:{fr:"Agence",ar:"الوكالة"},colContact:{fr:"Contact",ar:"تواصل"},contactNote:{fr:"Réponse par e-mail",ar:"الجواب عبر البريد الإلكتروني"},agencyLinks:[{href:"#maquettes",label:{fr:"Maquettes",ar:"النماذج"}},{href:"#services",label:{fr:"Ce qu'on fait",ar:"خدماتنا"}},{href:"#chiffres",label:{fr:"Chiffres",ar:"الأرقام"}},{href:"#methode",label:{fr:"Méthode",ar:"طريقتنا"}},{href:"#contact",label:{fr:"Contact",ar:"تواصل معنا"}}],copyright:{fr:"Tous droits réservés.",ar:"جميع الحقوق محفوظة."},bottomRight:{fr:"Fès · Maroc",ar:"فاس · المغرب"}};z();const B=document.getElementById("app"),O=window.matchMedia("(prefers-reduced-motion: reduce)");O.matches||document.documentElement.classList.add("has-motion");const d={ne:'<svg class="icon icon--ne" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M17 7H9M17 7v8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',e:'<svg class="icon icon--e" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',menu:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',close:'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'};function t(e=""){return String(e).replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r])}function N(e){return e.map(r=>`<span class="ln">${t(r)}</span>`).join("")}function S(e,r=0){return`<span class="label reveal" style="--d:${r}ms"><span>${t(e)}</span></span>`}function w(e,r,s=0){return`
    <div class="section-head">
      <div class="section-head__title">
        ${S(a(e.label),s)}
        <h2 id="${r}" class="reveal" style="--d:${s+60}ms">${N(a(e.title))}</h2>
      </div>
      <div class="section-head__aside">
        <span class="index reveal" style="--d:${s+100}ms" dir="ltr">${e.num}</span>
        <p class="reveal" style="--d:${s+140}ms">${t(a(e.intro))}</p>
      </div>
    </div>`}function F(e,r){const s=K(),n=r?"FR":t(a(o.langFr)),i=r?"AR":t(a(o.langAr));return`
    <div class="lang lang--${e}" role="group" aria-label="${t(a(o.langAria))}">
      <button type="button" class="lang__btn" data-lang="fr" aria-pressed="${s==="fr"}" lang="fr">${n}</button>
      <span class="lang__sep" aria-hidden="true">/</span>
      <button type="button" class="lang__btn" data-lang="ar" aria-pressed="${s==="ar"}" lang="ar">${i}</button>
    </div>`}function V(){const[e,r,s,n]=o.nav;return[e,r,{href:"#chiffres",label:{fr:"Chiffres",ar:"الأرقام"}},s,n].map((i,l)=>`
      <li>
        <a class="menu__link" href="${i.href}">
          <span class="index" dir="ltr">0${l+1}</span>
          <span class="menu__name">${t(a(i.label))}</span>
          ${d.ne}
        </a>
      </li>`).join("")}function X(){const e=o.nav.map(r=>`<li><a class="nav__link" href="${r.href}">${t(a(r.label))}</a></li>`).join("");return`
  <a class="skip" href="#contenu">${t(a(o.skip))}</a>
  <header class="header" id="haut">
    <div class="container header__inner">
      <a class="brand" href="#" aria-label="${t(a(o.brandAria))}">
        <img class="logo" aria-hidden="true" focusable="false" src="/weblik-logo-nobg-128.png" width="32" height="32" />
        <span class="brand__word" dir="ltr">Web Lik</span>
      </a>
      <nav class="nav" aria-label="${t(a(o.navAria))}">
        <ul class="nav__list">${e}</ul>
      </nav>
      <div class="header__actions">
        ${F("header",!0)}
        <a class="btn btn--primary header__cta" href="#contact"><span>${t(a(o.cta))}</span>${d.ne}</a>
        <button type="button" class="menu-btn" data-menu aria-expanded="false" aria-controls="menu" aria-label="${t(a(o.menuOpen))}">${d.menu}</button>
      </div>
    </div>
  </header>
  <div class="menu" id="menu" hidden>
    <div class="container menu__inner">
      <nav class="menu__nav" aria-label="${t(a(o.menuAria))}">
        <p class="label label--plain menu__label">${t(a(o.menuSections))}</p>
        <ol class="menu__list">${V()}</ol>
      </nav>
      <div class="menu__foot">
        ${F("menu",!1)}
        <a class="btn btn--primary" href="#contact" data-menu-link><span>${t(a(o.cta))}</span>${d.ne}</a>
        <a class="menu__mail" href="${v.mailto}" dir="ltr">${v.email}</a>
      </div>
    </div>
  </div>`}function G(){return`
  <div class="strip">
    <div class="container strip__inner">
      <span>${t(a(o.stripLeft))}</span>
      <span>${t(a(o.stripRight))}</span>
    </div>
  </div>`}function Y(e,r,s){const n=`${a(L.link)} ${e.name} (${a(o.newTab)})`,i=r===0?"eager":"lazy",l=r===0?' fetchpriority="high"':"";return`
    <a class="frame frame--${r+1} reveal" style="--d:${s}ms" href="${e.url}" target="_blank" rel="noopener" aria-label="${t(n)}">
      <img src="${e.image}" width="1440" height="900" loading="${i}" decoding="async"${l} alt="${t(a(e.alt))}">
      <span class="frame__cap">${t(a(e.cap))}</span>
    </a>`}function Q(){const e=p.proof.map((s,n)=>`${n?'<span class="sep" aria-hidden="true"></span>':""}<span>${t(a(s))}</span>`).join(""),r=W.slice(0,3).map((s,n)=>Y(s,n,280+n*90)).join("");return`
  <section class="section hero section--ruled" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero__eyebrow">
        ${S(a(p.label),0)}
        <span class="index hero__aside reveal" style="--d:80ms">${t(a(p.aside))}</span>
      </div>
      <div class="hero__grid">
        <div class="hero__copy">
          <h1 class="display hero__title" id="hero-title">${a(p.title).map((s,n)=>`<span class="ln reveal" style="--d:${60+n*80}ms">${t(s)}</span>`).join("")}</h1>
          <p class="lead reveal" style="--d:180ms">${t(a(p.lead))}</p>
          <div class="hero__actions reveal" style="--d:260ms">
            <a class="btn btn--primary btn--lg" href="#contact"><span>${t(a(p.ctaPrimary))}</span>${d.ne}</a>
            <a class="btn btn--secondary btn--lg" href="#maquettes"><span>${t(a(p.ctaSecondary))}</span>${d.e}</a>
          </div>
          <p class="hero__proof reveal" style="--d:340ms">${e}</p>
        </div>
        <div class="montage" role="group" aria-label="${t(a(p.montageAria))}">
          ${r}
          <p class="montage__note reveal" style="--d:560ms"><span class="sq" aria-hidden="true"></span>${t(a(p.montageNote))}</p>
        </div>
      </div>
    </div>
  </section>`}function Z(e,r){const s=e.features.map(l=>`<li><span>${a(l)}</span></li>`).join(""),n=`${a(L.link)} ${e.name} (${a(o.newTab)})`,i=`projet-${e.id}-nom`;return`
    <article class="work reveal" id="projet-${e.id}" aria-labelledby="${i}" style="--d:${r%3*60}ms">
      <div class="work__media">
        <img src="${e.image}" width="1440" height="900" loading="lazy" decoding="async" alt="${t(a(e.alt))}">
      </div>
      <div class="work__body">
        <p class="work__meta">
          <span class="work__num" dir="ltr">${e.num}</span>
          <span class="sq" aria-hidden="true"></span>
          <span>${t(a(e.tag))}</span>
        </p>
        <h3 class="work__name" id="${i}">
          <a href="${e.url}" target="_blank" rel="noopener" aria-label="${t(n)}">${e.name}</a>
        </h3>
        <p class="work__brand">${t(a(e.brand))}</p>
        <p class="work__desc">${t(a(e.desc))}</p>
        <ul class="work__features">${s}</ul>
        <p class="work__go" aria-hidden="true">
          <span class="work__go-label">${t(a(L.link))}</span>${d.ne}
          <span class="work__url" dir="ltr">${e.display}</span>
        </p>
      </div>
    </article>`}function ee(){return`
  <section class="section section--surface" id="maquettes" aria-labelledby="maquettes-title">
    <div class="container">
      ${w(L,"maquettes-title")}
      <div class="works">${W.map(Z).join("")}</div>
    </div>
  </section>`}function ae(){const e=y.items.map((r,s)=>`
      <a class="service reveal" href="#contact" data-opt="${r.opt}" style="--d:${s%3*50}ms">
        <span class="service__inner">
          <span class="service__num" dir="ltr">${r.num}</span>
          <span class="service__title">${t(a(r.title))}</span>
          <span class="service__meta">
            <span class="service__desc">${t(a(r.text))}</span>
            <span class="service__tags">${t(a(r.tags))}</span>
          </span>
          <span class="service__go"><span>${t(a(y.go))}</span>${d.ne}</span>
        </span>
      </a>`).join("");return`
  <section class="section section--ruled" id="services" aria-labelledby="services-title">
    <div class="container">
      ${w(y,"services-title")}
      <div class="services">${e}</div>
    </div>
  </section>`}function re(){const e=P.items.map((r,s)=>`
      <div class="metric reveal" style="--d:${s*70}ms">
        <dt class="metric__figure" dir="ltr">${t(r.figure)}</dt>
        <dd class="metric__label">${t(a(r.label))}</dd>
        <dd class="metric__support">${t(a(r.support))}</dd>
      </div>`).join("");return`
  <section class="section inverse" id="chiffres" aria-labelledby="chiffres-title">
    <div class="container">
      ${w(P,"chiffres-title")}
      <dl class="metrics metrics--4">${e}</dl>
    </div>
  </section>`}function te(){const e=R.steps.map((r,s)=>`
      <li class="step reveal" style="--d:${s%4*50}ms">
        <span class="step__num" dir="ltr"><span class="sq" aria-hidden="true"></span>${r.num}</span>
        <h3 class="step__title">${t(a(r.title))}</h3>
        <p class="step__text">${t(a(r.text))}</p>
      </li>`).join("");return`
  <section class="section" id="methode" aria-labelledby="methode-title">
    <div class="container">
      ${w(R,"methode-title")}
      <ol class="steps">${e}</ol>
    </div>
  </section>`}function _(e){return`<span class="field__error" id="${e}" role="alert"></span>`}function se(){const e=c.form,r=e.typeOptions.map(n=>`<option value="${n.opt}">${t(a(n.label))}</option>`).join(""),s=e.budgetOptions.map(n=>`<option value="${t(n.value)}">${t(a(n.label))}</option>`).join("");return`
  <section class="section inverse contact" id="contact" aria-labelledby="contact-title">
    <div class="container">
      <div class="formband">
        <div class="formband__copy">
          ${S(a(c.label),0)}
          <h2 id="contact-title" class="reveal" style="--d:60ms">${N(a(c.title))}</h2>
          <p class="lead reveal" style="--d:120ms">${t(a(c.lead))}</p>
          <div class="contact-direct reveal" style="--d:180ms">
            <a class="contact-direct__link" href="${v.mailto}" aria-label="${t(a(c.mailAria))}">
              <span dir="ltr">${v.email}</span>${d.ne}
            </a>
            <p class="contact-direct__note"><span class="sq" aria-hidden="true"></span>${t(a(c.directNote))}</p>
          </div>
        </div>

        <form class="form reveal" id="brief-form" style="--d:140ms" novalidate>
          <div class="form__row form__row--2">
            <label class="field">
              <span class="field__label">${t(a(e.name))}</span>
              <input name="name" type="text" autocomplete="name" required aria-describedby="err-name">
              ${_("err-name")}
            </label>
            <label class="field">
              <span class="field__label">${t(a(e.email))}</span>
              <input name="email" type="email" inputmode="email" autocomplete="email" dir="ltr" required aria-describedby="err-email">
              ${_("err-email")}
            </label>
          </div>
          <div class="form__row form__row--2">
            <label class="field">
              <span class="field__label">${t(a(e.type))}</span>
              <select name="type" required aria-describedby="err-type">
                <option value="">${t(a(e.typePlaceholder))}</option>
                ${r}
              </select>
              ${_("err-type")}
            </label>
            <label class="field">
              <span class="field__label">${t(a(e.budget))} <i>${t(a(e.optional))}</i></span>
              <select name="budget">
                <option value="">${t(a(e.budgetPlaceholder))}</option>
                ${s}
              </select>
            </label>
          </div>
          <label class="field">
            <span class="field__label">${t(a(e.desc))}</span>
            <textarea name="message" rows="5" minlength="20" maxlength="2000" required aria-describedby="hint-desc err-desc"></textarea>
            <span class="field__foot">
              <span class="field__hint" id="hint-desc">${t(a(e.descHint))}</span>
              <span class="field__count" data-count dir="ltr" aria-hidden="true">0 / 2000</span>
            </span>
            ${_("err-desc")}
          </label>
          <div class="form__hp" aria-hidden="true">
            <label>Ne pas remplir <input name="fax" type="text" tabindex="-1" autocomplete="off"></label>
          </div>
          <p class="form__status" data-status role="status" aria-live="polite" hidden></p>
          <button class="btn btn--primary btn--lg btn--block" type="submit"><span>${t(a(e.submit))}</span>${d.ne}</button>
          <p class="form__legal">${t(a(e.legal))}</p>
        </form>
      </div>
    </div>
  </section>`}function ne(){const e=y.items.map(s=>`<li><a href="#services" data-opt="${s.opt}">${t(a(s.title))}</a></li>`).join(""),r=m.agencyLinks.map(s=>`<li><a href="${s.href}">${t(a(s.label))}</a></li>`).join("");return`
  <footer class="footer inverse">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="footer__mark" href="#" aria-label="${t(a(o.brandAria))}">
            <img class="logo" aria-hidden="true" focusable="false" src="/weblik-logo-nobg-128.png" width="40" height="40" />
            <span dir="ltr">Web Lik</span>
          </a>
          <p class="footer__desc">${t(a(m.desc))}</p>
        </div>
        <div class="footer__cols">
          <div class="footer__col">
            <h2>${t(a(m.colServices))}</h2>
            <ul>${e}</ul>
          </div>
          <div class="footer__col">
            <h2>${t(a(m.colAgency))}</h2>
            <ul>${r}</ul>
          </div>
          <div class="footer__col">
            <h2>${t(a(m.colContact))}</h2>
            <ul>
              <li><a href="${v.mailto}" dir="ltr">${v.email}</a></li>
              <li><span>${t(a(m.bottomRight))}</span></li>
              <li><span>${t(a(m.contactNote))}</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <span dir="auto">© ${v.year} Web Lik. ${t(a(m.copyright))}</span>
        <span>${t(a(m.bottomRight))}</span>
      </div>
    </div>
  </footer>`}let k=!1,h=null;function H(){k=!1,h&&(h.disconnect(),h=null),document.documentElement.classList.remove("menu-open"),document.title=a(o.title);const e=document.querySelector('meta[name="description"]');e&&e.setAttribute("content",a(o.description)),B.innerHTML=`${X()}${G()}<main id="contenu">${Q()}${ee()}${ae()}${re()}${te()}${se()}</main>${ne()}`,C(),ie()}function C(){const e=document.querySelector(".header");e&&e.classList.toggle("is-stuck",window.scrollY>8)}function A(e,r=!1){const s=document.querySelector(".header"),n=s==null?void 0:s.querySelector("[data-menu]"),i=document.getElementById("menu");if(!(!n||!i))if(k=e,i.hidden=!e,s.classList.toggle("is-open",e),document.documentElement.classList.toggle("menu-open",e),n.setAttribute("aria-expanded",String(e)),n.setAttribute("aria-label",a(e?o.menuClose:o.menuOpen)),n.innerHTML=e?d.close:d.menu,e){const l=i.querySelector("a, button");l&&l.focus({preventScroll:!0})}else r&&n.focus({preventScroll:!0})}function ie(){const e=B.querySelectorAll(".reveal");if(O.matches||!("IntersectionObserver"in window)){e.forEach(s=>s.classList.add("is-in"));return}h=new IntersectionObserver(s=>{s.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-in"),h.unobserve(n.target))})},{rootMargin:"0px 0px -8% 0px",threshold:.05});const r=window.innerHeight-8;e.forEach(s=>{s.getBoundingClientRect().top<r?requestAnimationFrame(()=>s.classList.add("is-in")):h.observe(s)})}const le=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function g(e,r){const s=e.closest(".field");if(!s)return;const n=s.querySelector(".field__error");s.classList.toggle("has-error",!!r),e.setAttribute("aria-invalid",r?"true":"false"),n&&(n.textContent=r||"")}function oe(e){const r=c.form.errors,s=e.querySelector("[data-status]"),n=e.elements.name,i=e.elements.email,l=e.elements.type,u=e.elements.budget,$=e.elements.message;s&&(s.hidden=!0,s.classList.remove("is-ok"));const b=[],E=n.value.trim().length<2,M=!le.test(i.value.trim()),x=!l.value,D=$.value.trim().length<20;if(g(n,E?a(r.name):""),g(i,M?a(r.email):""),g(l,x?a(r.type):""),g($,D?a(r.desc):""),E&&b.push(n),M&&b.push(i),x&&b.push(l),D&&b.push($),b.length){b[0].focus();return}const q=[`${a(c.form.name)}: ${n.value.trim()}`,`${a(c.form.email)}: ${i.value.trim()}`,`${a(c.form.type)}: ${l.options[l.selectedIndex].textContent}`];u.value&&q.push(`${a(c.form.budget)}: ${u.options[u.selectedIndex].textContent}`),q.push("",$.value.trim());const I=`${a(o.cta)} · ${l.options[l.selectedIndex].textContent}`,U=`${v.mailto}?subject=${encodeURIComponent(I)}&body=${encodeURIComponent(q.join(`
`))}`;s&&(s.textContent=a(c.form.status),s.hidden=!1,s.classList.add("is-ok")),window.location.href=U}function ce(e){const r=document.querySelector('#brief-form select[name="type"]');if(!r)return;Array.from(r.options).find(n=>n.value===e)&&(r.value=e)}document.addEventListener("click",e=>{const r=e.target instanceof Element?e.target:null;if(!r)return;const s=r.closest(".lang__btn");if(s){const l=s.dataset.lang;if(J(l)){H();const u=document.querySelector(`.lang__btn[data-lang="${l}"]`);u&&u.focus({preventScroll:!0})}return}if(r.closest("[data-menu]")){A(!k);return}const n=r.closest("[data-opt]");n&&ce(n.dataset.opt),r.closest(".menu a")&&A(!1),r.closest(".brand, .footer__mark")&&(e.preventDefault(),window.scrollTo({top:0,behavior:O.matches?"auto":"smooth"}))});document.addEventListener("submit",e=>{const r=e.target;!(r instanceof HTMLFormElement)||r.id!=="brief-form"||(e.preventDefault(),oe(r))});document.addEventListener("input",e=>{const r=e.target;if(!(r instanceof HTMLElement))return;const s=r.closest("#brief-form");if(s){if(r.matches('[name="message"]')){const n=s.querySelector("[data-count]");n&&(n.textContent=`${r.value.length} / 2000`)}r.getAttribute("aria-invalid")==="true"&&g(r,"")}});document.addEventListener("change",e=>{const r=e.target;r instanceof HTMLElement&&r.closest("#brief-form")&&r.getAttribute("aria-invalid")==="true"&&g(r,"")});document.addEventListener("keydown",e=>{e.key==="Escape"&&k&&A(!1,!0)});window.addEventListener("scroll",C,{passive:!0});window.addEventListener("resize",C);H();
