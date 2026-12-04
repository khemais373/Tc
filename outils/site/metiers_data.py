# -*- coding: utf-8 -*-
"""Métiers du site Technic Compo : familles (= métiers du Design studio) et spécialités.
Source unique : sert à générer commun/metiers.js (recherche), les pages /metier/ et /ar/metier/."""

# Familles : clé = métier du studio
FAMILLES = {
 'medical': dict(slug='sante', fr='Santé', ar='الصحة', picto=0,
   titre='Imprimés pour médecins et professionnels de santé', titre_ar='مطبوعات للأطباء ومهنيي الصحة',
   intro="Ordonnances, certificats, fiches patients, cartes de visite et en-têtes : la même identité sur tous les imprimés du cabinet, en français et en arabe.",
   intro_ar="وصفات طبية، شهائد، ملفات المرضى، بطاقات زيارة ورؤوس رسائل: نفس الهوية على كل مطبوعات العيادة، بالفرنسية والعربية.",
   produits=['ordonnances','certificats','cartes','entetes','enveloppes','fiches','blocs','chemises']),
 'transport': dict(slug='transport', fr='Transport', ar='النقل', picto=0,
   titre='Imprimés pour le transport et la logistique', titre_ar='مطبوعات للنقل واللوجستيك',
   intro="Carnets de bons de livraison numérotés, cartes de visite, en-têtes et enveloppes pour votre société de transport.",
   intro_ar="دفاتر وصولات تسليم مرقمة، بطاقات زيارة، رؤوس رسائل وظروف لشركة النقل متاعك.",
   produits=['carnets','cartes','entetes','enveloppes','chemises','blocs']),
 'btp': dict(slug='btp', fr='BTP', ar='البناء والأشغال', picto=0,
   titre='Imprimés pour le bâtiment et les travaux publics', titre_ar='مطبوعات للبناء والأشغال العمومية',
   intro="Cartes de visite, en-têtes pour vos devis, chemises pour vos dossiers et carnets de bons de chantier.",
   intro_ar="بطاقات زيارة، رؤوس رسائل لعروض الأسعار، ملفات بلسان للملفات ودفاتر وصولات الحضيرة.",
   produits=['cartes','entetes','enveloppes','chemises','carnets','blocs']),
 'restaurant': dict(slug='restauration', fr='Restauration', ar='المطاعم والمقاهي', picto=0,
   titre='Imprimés pour restaurants, cafés et pâtisseries', titre_ar='مطبوعات للمطاعم والمقاهي والمرطبات',
   intro="Carnets de bons de commande, cartes de visite, blocs-notes et papeterie à l'image de votre maison. Et le menu par QR code avec Scandar.",
   intro_ar="دفاتر وصولات الطلبات، بطاقات زيارة، كنشات ومطبوعات على صورة محلك. والمنيو بالكود QR مع Scandar.",
   produits=['carnets','cartes','blocs','entetes','enveloppes']),
 'commerce': dict(slug='commerce', fr='Commerce', ar='التجارة', picto=0,
   titre='Imprimés pour commerces et boutiques', titre_ar='مطبوعات للمحلات التجارية',
   intro="Carnets de factures et de reçus, cartes de visite, en-têtes et enveloppes pour votre commerce.",
   intro_ar="دفاتر فواتير ووصولات، بطاقات زيارة، رؤوس رسائل وظروف لمحلك التجاري.",
   produits=['carnets','cartes','entetes','enveloppes','blocs']),
 'auto': dict(slug='garage', fr='Garage et auto', ar='السيارات', picto=0,
   titre='Imprimés pour garages et métiers de l’auto', titre_ar='مطبوعات للورشات ومهن السيارات',
   intro="Carnets d'ordres de réparation, cartes de visite, en-têtes pour vos factures et chemises pour les dossiers clients.",
   intro_ar="دفاتر أوامر التصليح، بطاقات زيارة، رؤوس رسائل للفواتير وملفات بلسان لملفات الحرفاء.",
   produits=['carnets','cartes','entetes','enveloppes','chemises']),
 'beaute': dict(slug='beaute', fr='Beauté', ar='التجميل', picto=0,
   titre='Imprimés pour salons de coiffure et instituts de beauté', titre_ar='مطبوعات لصالونات الحلاقة ومراكز التجميل',
   intro="Des cartes de visite soignées, des blocs-notes et une papeterie élégante pour votre salon ou votre institut.",
   intro_ar="بطاقات زيارة أنيقة، كنشات ومطبوعات راقية لصالونك أو مركز التجميل متاعك.",
   produits=['cartes','blocs','entetes','enveloppes','chemises']),
 'conseil': dict(slug='bureau-conseil', fr='Bureau et conseil', ar='المكاتب والاستشارات', picto=0,
   titre='Imprimés pour cabinets, agences et bureaux', titre_ar='مطبوعات للمكاتب والوكالات',
   intro="Papeterie complète pour expert-comptable, agence ou bureau d'études : cartes, en-têtes, enveloppes et chemises à rabat.",
   intro_ar="مطبوعات كاملة للخبير المحاسب والوكالة ومكتب الدراسات: بطاقات، رؤوس رسائل، ظروف وملفات بلسان.",
   produits=['cartes','entetes','enveloppes','chemises','blocs','carnets']),
 'informatique': dict(slug='informatique', fr='Informatique et communication', ar='الإعلامية والاتصال', picto=0,
   titre='Imprimés pour l’informatique, le web et la téléphonie', titre_ar='مطبوعات للإعلامية والواب والهواتف',
   intro="Une identité nette et moderne : cartes de visite, en-têtes, enveloppes et chemises pour vos propositions.",
   intro_ar="هوية واضحة وعصرية: بطاقات زيارة، رؤوس رسائل، ظروف وملفات بلسان لعروضك.",
   produits=['cartes','entetes','enveloppes','chemises','blocs']),
 'avocat': dict(slug='avocat', fr='Avocat et justice', ar='المحاماة والعدالة', picto=0,
   titre='Imprimés pour avocats, notaires et huissiers', titre_ar='مطبوعات للمحامين وعدول الإشهاد والعدول المنفذين',
   intro="En-têtes bilingues, enveloppes, chemises à rabat pour vos dossiers et blocs-notes lignés A4 : une papeterie à la hauteur de votre cabinet.",
   intro_ar="رؤوس رسائل بلغتين، ظروف، ملفات بلسان لقضاياك وكنشات A4 مسطرة: مطبوعات في مستوى مكتبك.",
   produits=['entetes','cartes','enveloppes','chemises','blocs']),
 'agriculture': dict(slug='agriculture', fr='Agriculture', ar='الفلاحة', picto=0,
   titre='Imprimés pour l’agriculture et les produits du terroir', titre_ar='مطبوعات للفلاحة ومنتوجات الجهة',
   intro="Cartes de visite, en-têtes, carnets de bons de livraison pour votre exploitation, huilerie ou commerce de dattes.",
   intro_ar="بطاقات زيارة، رؤوس رسائل، دفاتر وصولات تسليم لضيعتك أو معصرتك أو تجارة التمور.",
   produits=['cartes','entetes','enveloppes','carnets','blocs']),
}

# Spécialités : (slug, famille, nom FR, nom AR, activité FR, fonction FR, activité AR, fonction AR, n° du picto, mots-clés)
S = [
 ('medecin-generaliste','medical','Médecin généraliste','طبيب عام','Médecine générale','Médecin généraliste','طب عام','طبيب عام',0,'medecin docteur toubib generaliste cabinet medical طبيب دكتور طب عام tbib doktor'),
 ('dentiste','medical','Dentiste','طبيب أسنان','Médecine dentaire','Chirurgien-dentiste','طب الأسنان','طبيب أسنان',2,'dentiste dentaire orthodontiste chirurgien dentiste dents سنان اسنان أسنان tbib snan'),
 ('cardiologue','medical','Cardiologue','طبيب قلب','Cardiologie','Cardiologue','أمراض القلب والشرايين','طبيب قلب',3,'cardiologue cardio coeur cardiologie قلب طبيب قلب'),
 ('pediatre','medical','Pédiatre','طبيب أطفال','Pédiatrie','Pédiatre','طب الأطفال','طبيب أطفال',5,'pediatre pediatrie enfants bebe اطفال أطفال صغار'),
 ('gynecologue','medical','Gynécologue','طبيب نساء وتوليد','Gynécologie obstétrique','Gynécologue','أمراض النساء والتوليد','طبيب نساء وتوليد',1,'gynecologue gyneco obstetrique grossesse نساء توليد ولادة'),
 ('ophtalmologue','medical','Ophtalmologue','طبيب عيون','Ophtalmologie','Ophtalmologue','طب العيون','طبيب عيون',4,'ophtalmologue ophtalmo yeux vue عيون طبيب عيون'),
 ('dermatologue','medical','Dermatologue','طبيب جلد','Dermatologie','Dermatologue','الأمراض الجلدية','طبيب جلد',1,'dermatologue dermato peau جلد'),
 ('orl','medical','ORL','طبيب أنف وأذن وحنجرة','Oto-rhino-laryngologie','Médecin ORL','أمراض الأنف والأذن والحنجرة','طبيب أنف وأذن وحنجرة',1,'orl oreille nez gorge انف اذن حنجرة'),
 ('kinesitherapeute','medical','Kinésithérapeute','مختص في العلاج الطبيعي','Kinésithérapie','Kinésithérapeute','العلاج الطبيعي','مختص في العلاج الطبيعي',6,'kinesitherapeute kine kinesitherapie reeducation physiotherapie ترويض علاج طبيعي'),
 ('psychiatre','medical','Psychiatre, psychologue','طبيب نفسي','Psychiatrie','Psychiatre','الطب النفسي','طبيب نفسي',1,'psychiatre psychologue psy psychotherapeute نفسي'),
 ('laboratoire','medical','Laboratoire d’analyses','مخبر تحاليل','Analyses médicales','Biologiste','التحاليل الطبية','طبيب بيولوجي',7,'laboratoire labo analyses biologiste biologie مخبر تحاليل'),
 ('radiologie','medical','Radiologie, IRM, scanner','الأشعة والرنين المغناطيسي والسكانير','Imagerie médicale','Radiologue','التصوير الطبي','طبيب أشعة',1,'radiologie radiologue imagerie scanner irm rm resonance echographie radio mammographie اشعة أشعة تصوير سكانير رنين مغناطيسي'),
 ('pharmacie','medical','Pharmacie','صيدلية','Pharmacie','Pharmacien','صيدلية','صيدلي',8,'pharmacie pharmacien parapharmacie صيدلية صيدلي farmacia'),
 ('infirmier','medical','Infirmier, soins','ممرض','Soins infirmiers','Infirmier','العلاج والتمريض','ممرض',0,'infirmier infirmiere soins a domicile ممرض ممرضة تمريض'),
 ('sage-femme','medical','Sage-femme','قابلة','Suivi de grossesse','Sage-femme','متابعة الحمل','قابلة',1,'sage femme maieuticienne قابلة'),
 ('clinique','medical','Clinique','مصحة','Clinique pluridisciplinaire','Direction','مصحة متعددة الاختصاصات','الإدارة',0,'clinique polyclinique hopital centre medical مصحة مستشفى'),
 ('opticien','medical','Opticien','نظاراتي','Optique et lunetterie','Opticien','بصريات ونظارات','نظاراتي',4,'opticien optique lunettes نظارات بصريات'),
 ('veterinaire','medical','Vétérinaire','طبيب بيطري','Médecine vétérinaire','Vétérinaire','الطب البيطري','طبيب بيطري',9,'veterinaire veto animaux بيطري حيوانات'),

 ('avocat','avocat','Avocat','محامٍ','Droit des affaires','Avocat à la Cour','قانون الأعمال','محامٍ لدى الاستئناف',0,'avocat maitre cabinet avocats justice tribunal محامي محام افوكا avoka'),
 ('notaire','avocat','Notaire','عدل إشهاد','Actes et contrats','Notaire','العقود والحجج','عدل إشهاد',7,'notaire notariat actes contrats عدل اشهاد'),
 ('huissier','avocat','Huissier de justice','عدل منفذ','Huissier de justice','Huissier de justice','عدل منفذ','عدل منفذ',3,'huissier justice عدل منفذ'),
 ('conseil-juridique','avocat','Conseil juridique','مستشار قانوني','Conseil juridique','Conseiller juridique','الاستشارة القانونية','مستشار قانوني',5,'conseil juridique juriste مستشار قانوني'),

 ('expert-comptable','conseil','Expert-comptable','خبير محاسب','Expertise comptable','Expert-comptable','خبرة محاسبية','خبير محاسب',1,'expert comptable comptabilite fiscalite محاسب محاسبة خبير'),
 ('assurance','conseil','Assurance','وكالة تأمين','Agence d’assurance','Agent général','وكالة تأمين','وكيل عام',3,'assurance assureur agence assurances تأمين تامين'),
 ('immobilier','conseil','Agence immobilière','وكالة عقارية','Agence immobilière','Gérant','وكالة عقارية','المسير',0,'immobilier agence immobiliere location vente appartement عقارات عقاري'),
 ('agence-voyage','conseil','Agence de voyages','وكالة أسفار','Agence de voyages','Gérant','وكالة أسفار','المسير',6,'agence voyage voyages tourisme omra سفر أسفار اسفار سياحة عمرة'),
 ('formation','conseil','École, formation','مدرسة ومركز تكوين','Centre de formation','Directeur','مركز تكوين','المدير',3,'ecole formation cours creche jardin enfants etablissement prive مدرسة تكوين روضة دروس'),
 ('association','conseil','Association','جمعية','Association','Président','جمعية','الرئيس',7,'association ong club جمعية نادي'),
 ('bureau-etudes','conseil','Bureau d’études, consultant','مكتب دراسات','Conseil et études','Consultant','الاستشارات والدراسات','مستشار',2,'bureau etudes consultant consulting conseil مكتب دراسات استشارة'),

 ('transport-marchandises','transport','Transport de marchandises','نقل البضائع','Transport de marchandises','Gérant','نقل البضائع','المسير',0,'transport marchandises camion poids lourd routier شاحنة نقل بضائع'),
 ('transit','transport','Transitaire, logistique','عبور ولوجستيك','Transit et logistique','Transitaire','العبور واللوجستيك','وكيل عبور',6,'transitaire transit logistique douane import export ديوانة لوجستيك عبور'),
 ('taxi-louage','transport','Taxi, louage','تاكسي ولواج','Taxi et louage','Chauffeur','تاكسي ولواج','سائق',3,'taxi louage chauffeur تاكسي لواج'),
 ('demenagement','transport','Déménagement','نقل الأثاث','Déménagement','Gérant','نقل الأثاث','المسير',4,'demenagement meubles نقل اثاث أثاث'),
 ('livraison','transport','Livraison, coursier','التوصيل','Livraison express','Gérant','التوصيل السريع','المسير',2,'livraison coursier express colis توصيل'),

 ('entreprise-batiment','btp','Entreprise de bâtiment','مقاولة بناء','Bâtiment et travaux publics','Gérant','البناء والأشغال العمومية','المسير',0,'batiment construction entrepreneur entreprise chantier maçonnerie مقاولات مقاولة بناء'),
 ('architecte','btp','Architecte','مهندس معماري','Architecture','Architecte','الهندسة المعمارية','مهندس معماري',5,'architecte architecture plans مهندس معماري'),
 ('electricien','btp','Électricien','كهربائي','Électricité générale','Électricien','الكهرباء العامة','كهربائي',2,'electricien electricite كهربائي كهرباء trisian'),
 ('plombier','btp','Plombier','بلومبي','Plomberie et sanitaire','Plombier','الصحي والتوزيع','بلومبي',3,'plombier plomberie sanitaire chauffage بلومبي سباك'),
 ('menuiserie','btp','Menuiserie, aluminium','نجارة وألمنيوم','Menuiserie bois et aluminium','Menuisier','نجارة الخشب والألمنيوم','نجار',4,'menuisier menuiserie aluminium alu bois نجار نجارة ألمنيوم المنيوم'),
 ('peinture-decoration','btp','Peinture, décoration','الدهن والديكور','Peinture et décoration','Peintre','الدهن والديكور','دهان',5,'peintre peinture decoration staff دهان ديكور'),
 ('materiaux','btp','Matériaux, quincaillerie','مواد البناء','Matériaux de construction','Gérant','مواد البناء','المسير',2,'materiaux quincaillerie droguerie ciment مواد البناء'),

 ('restaurant','restaurant','Restaurant','مطعم','Restaurant','Gérant','مطعم','المسير',0,'restaurant resto cuisine مطعم ريستو'),
 ('cafe','restaurant','Café, salon de thé','مقهى','Café et salon de thé','Gérant','مقهى وصالون شاي','المسير',3,'cafe salon de the coffee shop مقهى قهوة'),
 ('patisserie','restaurant','Pâtisserie, boulangerie','مرطبات ومخبزة','Pâtisserie et boulangerie','Chef pâtissier','مرطبات ومخبزة','رئيس الحلويات',7,'patisserie boulangerie patissier boulanger gateaux pain حلويات مرطبات مخبزة خبز'),
 ('traiteur','restaurant','Traiteur, événements','ممول حفلات','Traiteur et réceptions','Gérant','ممول حفلات','المسير',2,'traiteur mariage fetes evenements reception عرس حفلات ممول'),
 ('fast-food','restaurant','Fast-food, pizzeria','أكلة سريعة','Fast-food','Gérant','أكلة سريعة','المسير',6,'fast food pizzeria pizza sandwich snack plan b بيتزا ساندويتش'),
 ('hotel','restaurant','Hôtel','نزل','Hôtellerie','Direction','نزل','الإدارة',2,'hotel maison d hotes hebergement residence نزل اوتيل'),

 ('alimentation','commerce','Alimentation générale','عطرية','Alimentation générale','Propriétaire','مواد غذائية عامة','صاحب المحل',3,'alimentation epicerie superette عطار عطرية حانوت'),
 ('boutique','commerce','Boutique de vêtements','محل ملابس','Prêt-à-porter','Gérante','ملابس جاهزة','المسيرة',0,'boutique vetements pret a porter mode chaussures ملابس حوايج'),
 ('bijouterie','commerce','Bijouterie','مصوغ','Bijouterie','Bijoutier','مصوغ','صايغي',5,'bijouterie bijoux or argent مصوغ صايغي ذهب'),
 ('grossiste','commerce','Grossiste, distribution','توزيع بالجملة','Distribution en gros','Gérant','التوزيع بالجملة','المسير',3,'grossiste distribution gros depot جملة توزيع'),
 ('librairie','commerce','Librairie, papeterie','مكتبة','Librairie et papeterie','Propriétaire','مكتبة ولوازم مدرسية','صاحب المكتبة',2,'librairie papeterie livres fournitures scolaires مكتبة كتب'),
 ('fleuriste','commerce','Fleuriste','بائع زهور','Fleuriste','Gérante','زهور ونباتات','المسيرة',7,'fleuriste fleurs زهور ورد'),

 ('garage-mecanique','auto','Mécanique auto','ميكانيك سيارات','Mécanique et carrosserie','Chef d’atelier','ميكانيك وهيكلة السيارات','رئيس الورشة',1,'garage mecanique mecanicien garagiste ميكانيك ميكانيسيان قاراج'),
 ('carrosserie','auto','Carrosserie, peinture auto','هيكلة السيارات','Carrosserie et peinture','Carrossier','الهيكلة والدهن','مختص في الهيكلة',4,'carrosserie carrossier tolerie peinture auto دهن سيارات هيكلة'),
 ('pieces-auto','auto','Pièces auto, pneus','قطع غيار وعجلات','Pièces détachées et pneumatiques','Gérant','قطع الغيار والعجلات','المسير',2,'pieces auto pieces detachees pneus pneumatiques قطع غيار عجلات'),
 ('location-voiture','auto','Location de voitures','كراء سيارات','Location de voitures','Gérant','كراء السيارات','المسير',0,'location voiture voitures rent a car كراء سيارات'),
 ('auto-ecole','auto','Auto-école','مدرسة سياقة','Auto-école','Moniteur','مدرسة تعليم السياقة','مدرب',3,'auto ecole permis conduite سياقة'),
 ('lavage-auto','auto','Lavage auto','غسيل السيارات','Lavage et entretien','Gérant','غسيل وتنظيف السيارات','المسير',7,'lavage auto station lavage غسيل سيارات'),

 ('coiffure','beaute','Salon de coiffure','صالون حلاقة','Coiffure et esthétique','Gérante','حلاقة وتجميل','المسيرة',0,'coiffure coiffeur coiffeuse barbier barber حلاق حجامة صالون'),
 ('esthetique','beaute','Institut de beauté, spa','مركز تجميل','Soins esthétiques','Esthéticienne','العناية والتجميل','مختصة تجميل',3,'esthetique estheticienne institut beaute spa hammam ongles onglerie تجميل حمام'),
 ('parfumerie','beaute','Parfumerie, cosmétiques','عطورات ومواد تجميل','Parfumerie et cosmétiques','Gérante','عطورات ومواد تجميل','المسيرة',4,'parfumerie parfum cosmetiques عطر عطورات'),
 ('salle-sport','beaute','Salle de sport, bien-être','قاعة رياضة','Fitness et bien-être','Coach','رياضة ورشاقة','مدرب',7,'salle de sport fitness musculation gym coach قاعة رياضة'),

 ('services-informatiques','informatique','Services informatiques','خدمات إعلامية','Services informatiques','Directeur technique','خدمات إعلامية','مدير تقني',0,'informatique informaticien maintenance ordinateur pc reseau اعلامية إعلامية حاسوب'),
 ('agence-web','informatique','Agence web, communication','وكالة واب واتصال','Communication et web','Directeur','الاتصال والواب','المدير',1,'agence web site internet marketing digital communication publicite pub اشهار إشهار'),
 ('telephonie','informatique','Téléphonie, multiservices','هواتف وخدمات','Téléphonie et multiservices','Gérant','هواتف وخدمات','المسير',7,'telephonie telephone smartphone reparation gsm publinet هاتف هواتف بوبلينات'),
 ('photographe','informatique','Photographe, vidéaste','مصور','Photo et vidéo','Photographe','تصوير فوتوغرافي وفيديو','مصور',3,'photographe photo video studio photo mariage مصور تصوير'),

 ('exploitation-agricole','agriculture','Exploitation agricole','ضيعة فلاحية','Exploitation agricole','Exploitant','ضيعة فلاحية','الفلاح',0,'agriculture agriculteur ferme exploitation فلاح فلاحة ضيعة'),
 ('huilerie','agriculture','Huilerie, huile d’olive','معصرة زيت الزيتون','Huile d’olive','Gérant','زيت الزيتون','المسير',4,'huilerie huile olive olives معصرة زيت زيتون'),
 ('dattes','agriculture','Dattes, produits du terroir','تمور ومنتوجات الجهة','Dattes et produits du terroir','Gérant','تمور ومنتوجات الجهة','المسير',6,'dattes deglet nour terroir تمر تمور'),
 ('elevage','agriculture','Élevage','تربية الماشية','Élevage','Éleveur','تربية الماشية والدواجن','مربي',3,'elevage betail volaille moutons ماشية دواجن دجاج'),
 ('pepiniere','agriculture','Pépinière, jardinage','مشتلة','Pépinière et jardins','Gérant','مشتلة وحدائق','المسير',1,'pepiniere jardinage plantes jardin مشتلة حديقة'),
 ('apiculture','agriculture','Apiculture, miel','تربية النحل','Apiculture','Apiculteur','تربية النحل والعسل','نحال',7,'apiculture miel abeilles نحل عسل'),
]
RESUMES = {
 'medical': ('Ordonnances, certificats, cartes','وصفات، شهائد، بطاقات'),
 'transport': ('Bons de livraison, cartes, en-têtes','وصولات تسليم، بطاقات، رؤوس رسائل'),
 'btp': ('En-têtes, chemises, cartes','رؤوس رسائل، ملفات، بطاقات'),
 'restaurant': ('Bons de commande, cartes, blocs','وصولات طلبات، بطاقات، كنشات'),
 'commerce': ('Factures, reçus, cartes','فواتير، وصولات، بطاقات'),
 'auto': ('Ordres de réparation, cartes','أوامر تصليح، بطاقات'),
 'beaute': ('Cartes, blocs-notes, en-têtes','بطاقات، كنشات، رؤوس رسائل'),
 'conseil': ('En-têtes, chemises, cartes','رؤوس رسائل، ملفات، بطاقات'),
 'informatique': ('Cartes, en-têtes, chemises','بطاقات، رؤوس رسائل، ملفات'),
 'avocat': ('En-têtes bilingues, chemises','رؤوس رسائل بلغتين، ملفات'),
 'agriculture': ('Cartes, bons de livraison','بطاقات، وصولات تسليم'),
}
for _k, (_a, _b) in RESUMES.items(): FAMILLES[_k]['resume'] = _a; FAMILLES[_k]['resume_ar'] = _b

SPECIALITES = [dict(slug=a, famille=b, fr=c, ar=d, activite=e, fonction=f, activite_ar=g, fonction_ar=h, picto=i, mots=j) for a,b,c,d,e,f,g,h,i,j in S]

PRODUITS = {  # nom, nom AR, prix dès (HT), quantité de référence
 'cartes': ('Cartes de visite','بطاقات زيارة',168,'1 000 cartes','1000 بطاقة'),
 'entetes': ('En-têtes de lettre','رؤوس رسائل',210,'1 000 feuilles','1000 ورقة'),
 'enveloppes': ('Enveloppes','ظروف',200,'1 000 enveloppes','1000 ظرف'),
 'chemises': ('Chemises à rabat','ملفات بلسان',2500,'1 000 chemises','1000 ملف'),
 'blocs': ('Blocs-notes','كنشات',100,'50 blocs','50 كنش'),
 'ordonnances': ('Ordonnances','وصفات طبية',70,'1 000 ordonnances','1000 وصفة'),
 'certificats': ('Certificats médicaux','شهائد طبية',70,'1 000 certificats','1000 شهادة'),
 'fiches': ('Fiches patients pliées 22 × 31','ملفات المرضى المطوية 22 × 31',192.5,'500 fiches','500 ملف'),
 'carnets': ('Carnets autocopiants','دفاتر بنسخ',None,'devis selon format','حسب المقاس'),
 # Imprimés de métier (studio, 29/11/2026) : prix de la plus petite quantité
 'pochettes': ('Pochettes d’imagerie','حافظات التصوير الطبي',260,'500 pochettes','500 حافظة'),
 'bandes': ('Bandes de toilette','أشرطة المراحيض',150,'1 000 bandes','1000 شريط'),
 'portecartes': ('Porte-cartes clés','حافظات بطاقات المفاتيح',153,'500 porte-cartes','500 حافظة'),
 'accroches': ('Accroche-portes','معلقات الأبواب',204.25,'250 accroche-portes','250 معلقة'),
 'tombola': ('Carnets de tombola','دفاتر تومبولا',159.44,'20 carnets','20 دفتر'),
 'chevalets': ('Chevalets QR code','حوامل طاولة بكود QR',116.95,'50 chevalets','50 حاملا'),
 'minimenus': ('Mini-menus QR code','قوائم صغيرة بكود QR',137.25,'50 mini-menus','50 قائمة'),
 'sets': ('Sets de table','مفارش الطاولة',110,'1 000 sets','1000 مفرش'),
 'menus': ('Menus A4','قوائم طعام A4',218.15,'50 menus','50 قائمة'),
 'depliants': ('Dépliants 3 volets','مطويات بثلاث طيات',276.5,'500 dépliants','500 مطوية'),
 'flyers': ('Flyers A5','مناشير A5',244,'1 000 flyers','1000 منشور'),
 'affiches': ('Affiches A3','معلقات A3',96.35,'50 affiches','50 معلقة'),
 'etiquettes': ('Étiquettes produit','ملصقات المنتجات',100.5,'500 étiquettes','500 ملصقة'),
 'autocollants': ('Petits autocollants','ملصقات صغيرة',35,'500 autocollants','500 ملصقة'),
 'etiqcles': ('Étiquettes porte-clés','بطاقات المفاتيح',60,'500 étiquettes','500 بطاقة'),
 'colis': ('Étiquettes colis','ملصقات الطرود',79,'1 000 étiquettes','1000 ملصقة'),
 'boncadeaux': ('Bons cadeaux','قسائم هدايا',178.1,'100 bons','100 قسيمة'),
 'garanties': ('Certificats de garantie','شهائد ضمان',105.5,'250 certificats','250 شهادة'),
 'attestations': ('Attestations A4','شهائد A4',92.6,'50 attestations','50 شهادة'),
}

# ======================= Imprimés utiles par métier (29/11/2026) =======================
# Pour chaque spécialité : produits du studio (par ordre d'importance), documents de carnet adaptés,
# et autres imprimés Technic Compo à proposer (hors studio).
# Codes produits : cartes, entetes, enveloppes, chemises, blocs, ordonnances, certificats, fiches, carnets
# Codes carnets : facture, bl (bon de livraison), bc (bon de commande fournisseur), devis, recu, mission (ordre de mission),
#                 reparation (ordre de réparation), intervention (bon d'intervention), salle (bon de commande en salle)
SOIN = ['ordonnances', 'certificats', 'fiches']
BUREAU = ['entetes', 'enveloppes', 'cartes', 'chemises', 'blocs']
P = lambda produits, carnets='', autres='': dict(produits=produits.split(), carnets=carnets.split(), autres=[a.strip() for a in autres.split(';') if a.strip()])
IMPRIMES = {
 # Santé : ordonnances, certificats et fiches seulement pour ceux qui consultent et signent
 'medecin-generaliste': P('ordonnances certificats fiches cartes entetes enveloppes blocs chemises', 'recu', 'Sous-main calendrier ; Cartes de rendez-vous (verso de la carte)'),
 'dentiste': P('ordonnances certificats fiches cartes entetes enveloppes chemises blocs', 'recu devis', 'Cartes de rendez-vous (verso de la carte) ; Sous-main calendrier'),
 'cardiologue': P('ordonnances certificats fiches cartes entetes enveloppes chemises', 'recu', 'Chemises pour comptes rendus d’examens ; Sous-main calendrier'),
 'pediatre': P('ordonnances certificats fiches cartes entetes enveloppes blocs', 'recu', 'Carnets de vaccination (sur devis) ; Sous-main calendrier'),
 'gynecologue': P('ordonnances certificats fiches cartes entetes enveloppes chemises', 'recu', 'Sous-main calendrier'),
 'ophtalmologue': P('ordonnances certificats fiches cartes entetes enveloppes', 'recu', 'Sous-main calendrier'),
 'dermatologue': P('ordonnances certificats fiches cartes entetes enveloppes', 'recu', 'Sous-main calendrier'),
 'orl': P('ordonnances certificats fiches cartes entetes enveloppes', 'recu', 'Sous-main calendrier'),
 'kinesitherapeute': P('fiches cartes entetes enveloppes blocs', 'recu', 'Cartes de rendez-vous (verso de la carte)'),
 'psychiatre': P('ordonnances certificats fiches cartes entetes enveloppes', 'recu', 'Ordonnances : pour le psychiatre seulement (le psychologue ne prescrit pas)'),
 'laboratoire': P('entetes enveloppes cartes chemises blocs', 'recu facture', 'Pack laboratoire : en-têtes et enveloppes à fenêtre pour les résultats'),
 'radiologie': P('entetes enveloppes cartes', 'recu facture', 'Pochettes d’imagerie 25 × 35, 30 × 40 et 22,9 × 32,4'),
 'pharmacie': P('cartes entetes enveloppes blocs', 'facture bc recu', ''),
 'infirmier': P('fiches cartes entetes enveloppes', 'recu', 'Fiches de suivi des soins'),
 'sage-femme': P('fiches cartes entetes enveloppes', 'recu', ''),
 'clinique': P('entetes enveloppes ordonnances certificats fiches chemises cartes blocs', 'facture recu bc', 'Pochettes d’imagerie ; Dépliants de présentation ; Registres'),
 'opticien': P('cartes entetes enveloppes blocs', 'facture devis bc recu', ''),
 'veterinaire': P('ordonnances certificats fiches cartes entetes enveloppes', 'recu facture', 'Fiches de suivi de l’animal'),
 # Avocat et justice : papeterie de cabinet, jamais d'ordonnance
 'avocat': P('entetes enveloppes chemises cartes blocs', 'recu facture', 'Registres'),
 'notaire': P('entetes enveloppes chemises cartes blocs', 'recu facture', 'Registres'),
 'huissier': P('entetes enveloppes chemises cartes', 'recu facture', 'Registres'),
 'conseil-juridique': P('entetes enveloppes chemises cartes blocs', 'facture devis', ''),
 # Bureau et conseil
 'expert-comptable': P('entetes enveloppes chemises cartes blocs', 'facture recu', ''),
 'assurance': P('entetes enveloppes chemises cartes blocs', 'recu', 'Dépliants'),
 'immobilier': P('cartes entetes enveloppes chemises blocs', 'recu', 'Dépliants ; Affiches de vitrine'),
 'agence-voyage': P('cartes entetes enveloppes chemises blocs', 'facture devis recu', 'Dépliants ; Pochettes de voyage (chemises à rabat)'),
 'formation': P('entetes enveloppes chemises cartes blocs', 'recu facture', 'Dépliants ; Attestations (sur devis)'),
 'association': P('entetes enveloppes cartes blocs', 'recu', 'Dépliants ; Affiches'),
 'bureau-etudes': P('entetes enveloppes chemises cartes blocs', 'devis facture', ''),
 # Transport
 'transport-marchandises': P('carnets cartes entetes enveloppes chemises', 'bl facture mission recu', ''),
 'transit': P('carnets entetes enveloppes chemises cartes', 'bl facture devis', ''),
 'taxi-louage': P('carnets cartes', 'recu', ''),
 'demenagement': P('carnets cartes entetes enveloppes', 'devis facture bl recu', 'Dépliants'),
 'livraison': P('carnets cartes entetes enveloppes', 'bl recu facture', ''),
 # BTP
 'entreprise-batiment': P('carnets entetes enveloppes chemises cartes blocs', 'devis facture bl bc intervention', ''),
 'architecte': P('entetes enveloppes chemises cartes blocs', 'facture devis', ''),
 'electricien': P('carnets cartes entetes enveloppes', 'intervention devis facture', ''),
 'plombier': P('carnets cartes entetes enveloppes', 'intervention devis facture', ''),
 'menuiserie': P('carnets cartes entetes enveloppes', 'devis facture bl', ''),
 'peinture-decoration': P('carnets cartes entetes enveloppes', 'devis facture intervention', ''),
 'materiaux': P('carnets cartes entetes enveloppes blocs', 'bl facture bc devis recu', ''),
 # Restauration
 'restaurant': P('carnets cartes blocs entetes enveloppes', 'salle facture recu', 'Menu par QR code (Scandar) ; Stickers et chevalets QR ; Sous-verres QR'),
 'cafe': P('carnets cartes blocs', 'salle recu', 'Menu par QR code (Scandar) ; Stickers et chevalets QR ; Sous-verres QR'),
 'patisserie': P('carnets cartes blocs entetes', 'facture bl recu', ''),
 'traiteur': P('carnets cartes entetes enveloppes chemises', 'devis facture recu', 'Dépliants et menus'),
 'fast-food': P('carnets cartes', 'salle recu', 'Menu par QR code (Scandar) ; Stickers QR'),
 'hotel': P('entetes enveloppes cartes blocs chemises carnets', 'facture recu bc', 'Chevalets et stickers QR Scandar (chambres, réception) ; Pochettes d’accueil (chemises à rabat)'),
 # Commerce
 'alimentation': P('carnets cartes', 'facture bl bc recu', ''),
 'boutique': P('cartes carnets blocs', 'facture recu', 'Stickers QR de vitrine'),
 'bijouterie': P('cartes carnets entetes enveloppes', 'facture recu', 'Certificats de garantie (sur devis)'),
 'grossiste': P('carnets entetes enveloppes cartes chemises', 'facture bl bc devis recu', ''),
 'librairie': P('carnets cartes blocs entetes', 'facture bl bc recu', ''),
 'fleuriste': P('cartes carnets', 'facture recu', ''),
 # Garage et auto
 'garage-mecanique': P('carnets cartes entetes enveloppes chemises', 'reparation devis facture recu', ''),
 'carrosserie': P('carnets cartes entetes enveloppes chemises', 'reparation devis facture', ''),
 'pieces-auto': P('carnets cartes entetes enveloppes', 'facture bl bc devis recu', ''),
 'location-voiture': P('carnets cartes entetes enveloppes chemises', 'recu facture', 'Contrats de location (sur devis)'),
 'auto-ecole': P('carnets cartes entetes enveloppes chemises', 'recu', ''),
 'lavage-auto': P('cartes carnets', 'recu', 'Cartes de fidélité (verso de la carte)'),
 # Beauté
 'coiffure': P('cartes carnets blocs', 'recu', 'Cartes de rendez-vous ou de fidélité (verso de la carte) ; Stickers QR'),
 'esthetique': P('cartes carnets blocs entetes', 'recu', 'Cartes de rendez-vous (verso de la carte)'),
 'parfumerie': P('cartes carnets blocs', 'facture recu', ''),
 'salle-sport': P('cartes carnets entetes enveloppes', 'recu', 'Cartes d’abonnement (verso de la carte)'),
 # Informatique et communication
 'services-informatiques': P('entetes enveloppes cartes chemises carnets blocs', 'intervention devis facture bl', ''),
 'agence-web': P('entetes enveloppes cartes chemises blocs', 'devis facture', ''),
 'telephonie': P('cartes carnets', 'intervention facture recu', ''),
 'photographe': P('cartes entetes enveloppes chemises carnets', 'devis facture recu', ''),
 # Agriculture
 'exploitation-agricole': P('carnets cartes entetes enveloppes', 'bl facture recu', ''),
 'huilerie': P('carnets cartes entetes enveloppes', 'recu bl facture', ''),
 'dattes': P('carnets cartes entetes enveloppes', 'bl facture bc', ''),
 'elevage': P('carnets cartes', 'bl facture recu', ''),
 'pepiniere': P('carnets cartes', 'facture devis bl recu', ''),
 'apiculture': P('cartes carnets', 'facture recu', ''),
}
# ======================= Imprimés propres au métier, ajoutés au studio (29/11/2026) =======================
# Insérés après les deux premiers imprimés du métier (ou en tête : pochettes pour la radiologie).
# Les imprimés qui passent dans le studio sortent de la liste « Aussi chez Technic Compo ».
METIER_EN_PLUS = {
 'kinesitherapeute': 'depliants', 'laboratoire': 'depliants', 'radiologie': 'pochettes depliants', 'clinique': 'pochettes depliants affiches',
 'pharmacie': 'etiquettes flyers', 'opticien': 'garanties flyers boncadeaux', 'veterinaire': 'etiquettes',
 'expert-comptable': 'depliants', 'assurance': 'depliants flyers', 'immobilier': 'affiches depliants flyers', 'agence-voyage': 'depliants flyers affiches',
 'formation': 'attestations depliants flyers affiches', 'association': 'affiches flyers attestations', 'bureau-etudes': 'depliants',
 'transport-marchandises': 'colis depliants', 'transit': 'colis depliants', 'demenagement': 'flyers colis affiches', 'livraison': 'colis flyers',
 'entreprise-batiment': 'depliants', 'architecte': 'depliants', 'electricien': 'autocollants flyers', 'plombier': 'autocollants flyers',
 'menuiserie': 'flyers depliants', 'peinture-decoration': 'flyers', 'materiaux': 'flyers depliants affiches',
 'restaurant': 'menus chevalets minimenus sets depliants flyers boncadeaux', 'cafe': 'menus chevalets minimenus sets flyers',
 'patisserie': 'etiquettes depliants flyers', 'traiteur': 'depliants menus flyers etiquettes', 'fast-food': 'chevalets depliants sets flyers menus',
 'hotel': 'bandes portecartes accroches tombola chevalets minimenus menus sets depliants boncadeaux',
 'alimentation': 'flyers affiches etiquettes', 'boutique': 'boncadeaux flyers affiches', 'bijouterie': 'garanties boncadeaux flyers',
 'grossiste': 'colis depliants flyers', 'librairie': 'flyers affiches etiquettes', 'fleuriste': 'boncadeaux flyers etiquettes',
 'garage-mecanique': 'autocollants etiqcles flyers', 'carrosserie': 'etiqcles flyers', 'pieces-auto': 'garanties autocollants flyers',
 'location-voiture': 'flyers depliants', 'auto-ecole': 'attestations flyers affiches', 'lavage-auto': 'flyers',
 'coiffure': 'boncadeaux flyers', 'esthetique': 'boncadeaux depliants', 'parfumerie': 'boncadeaux etiquettes flyers', 'salle-sport': 'flyers affiches depliants',
 'services-informatiques': 'garanties autocollants depliants', 'agence-web': 'depliants flyers', 'telephonie': 'garanties flyers affiches', 'photographe': 'boncadeaux depliants flyers',
 'exploitation-agricole': 'etiquettes', 'huilerie': 'etiquettes depliants flyers', 'dattes': 'etiquettes colis', 'pepiniere': 'etiquettes flyers', 'apiculture': 'etiquettes flyers',
}
AUTRES_DANS_STUDIO = {'Affiches', 'Affiches de vitrine', 'Attestations (sur devis)', 'Certificats de garantie (sur devis)', 'Dépliants', 'Dépliants de présentation', 'Dépliants et menus',
                      'Pochettes d’imagerie', 'Pochettes d’imagerie 25 × 35, 30 × 40 et 22,9 × 32,4'}
REMPLACE_AUTRES = {'Stickers et chevalets QR': 'Stickers QR', 'Chevalets et stickers QR Scandar (chambres, réception)': 'Stickers QR Scandar (chambres, réception)'}
for _slug, _codes in METIER_EN_PLUS.items():
    _i = IMPRIMES[_slug]; _n = [c for c in _codes.split() if c not in _i['produits']]
    _pos = 0 if _slug == 'radiologie' else min(2, len(_i['produits']))
    _i['produits'][_pos:_pos] = _n
    _i['autres'] = [REMPLACE_AUTRES.get(a, a) for a in _i['autres'] if a not in AUTRES_DANS_STUDIO]
assert all(c in PRODUITS for _i in IMPRIMES.values() for c in _i['produits']), [c for _i in IMPRIMES.values() for c in _i['produits'] if c not in PRODUITS]

DOCS_CARNETS = {'facture': ('Facture', 'فاتورة'), 'bl': ('Bon de livraison', 'وصل تسليم'), 'bc': ('Bon de commande', 'وصل طلب'), 'devis': ('Devis', 'عرض سعر'),
                'recu': ('Reçu', 'وصل'), 'mission': ('Ordre de mission', 'أمر بمهمة'), 'reparation': ('Ordre de réparation', 'أمر بالتصليح'),
                'intervention': ('Bon d’intervention', 'وصل تدخل'), 'salle': ('Bon de commande en salle', 'وصل طلب في القاعة')}

def _union(listes):
    vus = []
    for l in listes:
        for x in l:
            if x not in vus: vus.append(x)
    return vus
for _i in IMPRIMES.values():
    if _i['carnets'] and 'carnets' not in _i['produits']: _i['produits'].append('carnets')   # documents de carnet → produit « carnets »
for _s in SPECIALITES:
    _i = IMPRIMES[_s['slug']]; _s['produits'] = _i['produits']; _s['carnets'] = _i['carnets']; _s['autres'] = _i['autres']
for _k, _f in FAMILLES.items():
    _sp = [s for s in SPECIALITES if s['famille'] == _k]
    # ordre : par nombre de spécialités qui en ont besoin, puis par rang moyen
    _tous = _union(s['produits'] for s in _sp)
    # ordre d'origine de la famille (ordonnances d'abord pour la santé…), puis ce qui manque, par fréquence
    _rest = sorted([p for p in _tous if p not in _f['produits']], key=lambda p: -sum(p in s['produits'] for s in _sp))
    _f['produits'] = [p for p in _f['produits'] if p in _tous] + _rest
    _f['carnets'] = _union(s['carnets'] for s in _sp)
assert set(IMPRIMES) == {s['slug'] for s in SPECIALITES}, set(IMPRIMES) ^ {s['slug'] for s in SPECIALITES}

AUTRES_AR = {
 'Affiches': 'معلقات', 'Affiches de vitrine': 'معلقات للواجهة', 'Attestations (sur devis)': 'شهائد (بعرض سعر)', 'Carnets de vaccination (sur devis)': 'دفاتر التلاقيح (بعرض سعر)',
 'Cartes de fidélité (verso de la carte)': 'بطاقات وفاء (ظهر البطاقة)', 'Cartes de rendez-vous (verso de la carte)': 'بطاقات مواعيد (ظهر البطاقة)',
 'Cartes de rendez-vous ou de fidélité (verso de la carte)': 'بطاقات مواعيد أو وفاء (ظهر البطاقة)', 'Cartes d’abonnement (verso de la carte)': 'بطاقات اشتراك (ظهر البطاقة)',
 'Certificats de garantie (sur devis)': 'شهائد ضمان (بعرض سعر)', 'Chemises pour comptes rendus d’examens': 'ملفات لتقارير الفحوصات',
 'Chevalets et stickers QR Scandar (chambres, réception)': 'حوامل وملصقات QR من Scandar (الغرف، الاستقبال)', 'Contrats de location (sur devis)': 'عقود كراء (بعرض سعر)',
 'Dépliants': 'مطويات', 'Dépliants de présentation': 'مطويات تعريفية', 'Dépliants et menus': 'مطويات وقوائم', 'Fiches de suivi de l’animal': 'بطاقات متابعة الحيوان',
 'Fiches de suivi des soins': 'بطاقات متابعة العلاج', 'Menu par QR code (Scandar)': 'قائمة بكود QR (Scandar)',
 'Ordonnances : pour le psychiatre seulement (le psychologue ne prescrit pas)': 'الوصفات: للطبيب النفسي فقط (المختص النفسي لا يصف الأدوية)',
 'Pack laboratoire : en-têtes et enveloppes à fenêtre pour les résultats': 'باقة المخبر: رؤوس رسائل وظروف بنافذة للنتائج', 'Pochettes de voyage (chemises à rabat)': 'حافظات السفر (ملفات بلسان)',
 'Pochettes d’accueil (chemises à rabat)': 'حافظات الاستقبال (ملفات بلسان)', 'Pochettes d’imagerie': 'حافظات التصوير الطبي',
 'Pochettes d’imagerie 25 × 35, 30 × 40 et 22,9 × 32,4': 'حافظات التصوير الطبي 25 × 35 و30 × 40 و22,9 × 32,4', 'Registres': 'سجلات', 'Sous-main calendrier': 'لوحة مكتب برزنامة',
 'Sous-verres QR': 'قواعد كؤوس QR', 'Stickers QR': 'ملصقات QR', 'Stickers QR de vitrine': 'ملصقات QR للواجهة', 'Stickers et chevalets QR': 'ملصقات وحوامل QR', 'Stickers QR Scandar (chambres, réception)': 'ملصقات QR من Scandar (الغرف، الاستقبال)',
}
assert {a for i in IMPRIMES.values() for a in i['autres']} <= set(AUTRES_AR), {a for i in IMPRIMES.values() for a in i['autres']} - set(AUTRES_AR)
