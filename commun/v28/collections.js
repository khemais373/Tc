/* Technic Compo • V28. Les créations V27 gardent leurs identifiants. */
window.TC28=(()=>{
'use strict';
const ar=document.documentElement.lang==='ar',L=(s,t)=>ar?t:s;
const P=window.FLYERS_PHOTO, {SPE,de,photo,image,blocs,surFond,fonce,pale}=P.outils;
/* Accents des noms de modèles tirés des noms de fichiers */
const ACCENTS={'Beaute':'Beauté','Cafe':'Café','Canape':'Canapé','Degrade':'Dégradé','Demenagement':'Déménagement','Electricien':'Électricien','Materiaux':'Matériaux','Molecules':'Molécules','Patisserie':'Pâtisserie','Pepiniere':'Pépinière','Petales':'Pétales','Pieces':'Pièces','Refrigerateur':'Réfrigérateur','Telephonie':'Téléphonie','Televiseur':'Téléviseur','Hotel':'Hôtel','deco':'déco','decoration':'décoration','dore':'doré','dores':'dorés','ecole':'école','electrique':'électrique','geometrique':'géométrique','guilloche':'guilloché','mecanique':'mécanique','medicale':'médicale','stylisee':'stylisée','ecg':'ECG'};
const accents=t=>t.replace(/[A-Za-z]+(?![\u00C0-\u024F])/g,(w,p)=>/[\u00C0-\u024F]/.test(t[p-1]||'')?w:ACCENTS[w]||w);
const names={flyers:'F',affiches:'A',depliants:'V',menus:'M',etiquettes:'E',boncadeaux:'B',attestations:'J',garanties:'G',pochettes:'P'};
const palettes=['7E1F14 FBD14B','123C35 D79E69','672844 F8BBAD','22292B DC5B31','183683 63DFD6','312948 E6AAFD','193F50 ECAB63','2B3C21 BCD475','641D29 FFC594','02275B EA6644','271B15 C69E65','145852 9EDAD2','372864 F8B763','3B1D3A EF7398','1A2533 C9AD79','183C75 B5CDF5','37473B DCC79B','4B3025 F0B083','4F275C CFB8EF','162D33 F0C04D'].map(x=>'#'+x.replace(' ','|#'));
const styles=['moderne','prestige','creatif','simple','couleur'],faces=['oswald','dmserif','poppins','lora','montserrat','playfair','josefin','raleway','baskerville','cormorant'];
const targets={flyers:200,affiches:100,depliants:80,menus:60,etiquettes:80,boncadeaux:40,attestations:40,garanties:30,pochettes:40};
const labels={offre:['Offre ou prix','العرض أو السعر'],action28:['Appel à l’action','دعوة للتواصل'],moment28:['Date, horaires ou surface','التاريخ أو التوقيت أو المساحة'],mention28:['Origine ou mention','المنشأ أو البيان']};
const themes=`fast-food|Midi Club|Double cheddar|19 DT|Burger maison/Frites dorées/Boisson fraîche|Commander|resto-burger-double-cheddar
immobilier|Dar Immobilier|La maison au patio bleu|640 000 DT|Salon sur jardin/Trois chambres/Patio privatif|Planifier une visite|immobilier-interieur
patisserie|Maison Néroli|Douceurs de Tunis|36 DT|Baklawa/Kaak warka/Makroudh|Réserver le coffret|resto-patisseries-tunisiennes
peinture-decoration|Atelier Ocre|La couleur change tout|Sur devis|Préparation/Enduits/Finition|Demander un devis|peinture-decoration-resultat
restaurant|La Table du port|Retour de pêche|32 DT|Salade du marché/Daurade au citron/Dessert maison|Réserver une table|resto-daurade-grillee-citron
cafe|Café Central|Un matin en terrasse|12 DT|Café fraîchement moulu/Viennoiserie/Jus de saison|Nous retrouver|resto-croissant-cafe
traiteur|Les Oliviers|Votre table de fête|Sur mesure|Cocktail d’accueil/Buffet chaud/Pâtisseries fines|Composer un buffet|resto-buffet-traiteur
opticien|Regard|Une monture à votre image|En boutique|Choix de montures/Verres et finitions/Ajustement|Découvrir la collection
boutique|Studio Lin|La collection d’été|Dès 45 DT|Lin naturel/Coupes légères/Accessoires|Passer en boutique
agence-voyage|Horizons|Parenthèse en bord de mer|3 nuits|Hébergement/Excursions/Transferts|Préparer mon départ
formation|Cap Campus|Les ateliers de rentrée|6 séances|Cours du soir/Cas pratiques/Projet final|S’inscrire
association|Voisins|Ensemble au quartier|Entrée libre|Accueil/Ateliers/Rencontres|Rejoindre l’équipe
demenagement|Atlas Déménagement|Changez d’adresse|Sur devis|Visite préalable/Emballage/Installation|Estimer mon volume
livraison|Rapid Colis|De porte à porte|Dès 8 DT|Collecte/Suivi/Remise au destinataire|Organiser un retrait
electricien|Courant Plus|Lumière sur vos projets|Sur devis|Tableaux/Câblage/Éclairage|Prendre rendez-vous
plombier|Aqua Services|Une fuite à réparer ?|Dépannage|Recherche de fuite/Robinetterie/Sanitaires|Appeler un technicien
menuiserie|Ligne Alu|Ouvrir la maison|Sur mesure|Fenêtres/Baies vitrées/Pergolas|Demander une visite
materiaux|Comptoir du bâtiment|Du sol au plafond|Prix pro|Revêtement/Outillage/Livraison|Demander le tarif
alimentation|Le Marché|Le panier de la semaine|25 DT|Produits frais/Épicerie/Sélection locale|Réserver un panier
bijouterie|Atelier Lune|Éclats de lumière|Série limitée|Bagues/Colliers/Créations sur mesure|Prendre rendez-vous
grossiste|Tunis Négoce|Vos achats en volume|Tarif pro|Vente en gros/Préparation/Expédition|Recevoir le catalogue
librairie|Marge|La rentrée se prépare|Dès 15 DT|Cahiers/Écriture/Listes scolaires|Déposer ma liste
fleuriste|Brin de jasmin|Fleurs de saison|Dès 39 DT|Bouquets/Compositions/Livraison|Commander un bouquet
garage-mecanique|Auto Point|Prêt pour la route|Forfait 99 DT|Vidange/Filtres/Contrôle des niveaux|Réserver un créneau
carrosserie|Reflet Auto|Retrouver son éclat|Sur devis|Diagnostic/Redressage/Peinture|Demander une estimation
pieces-auto|Comptoir Auto|La bonne référence|Prix atelier|Pneus/Freinage/Accessoires|Vérifier le stock
location-voiture|Cap Location|À vous la route|Dès 85 DT|Citadine/Berline/Familiale|Réserver un véhicule
auto-ecole|En Route|Votre premier volant|Inscription|Code/Conduite/Séances libres|Découvrir les formules
lavage-auto|Éclat|Un nouveau départ|Dès 20 DT|Intérieur/Extérieur/Lustrage|Choisir un lavage
coiffure|Studio Boucle|Changer de tête|Dès 30 DT|Conseil/Coupe/Brushing|Prendre rendez-vous
parfumerie|Ambre|Les notes de l’été|50 ml|Agrumes/Jasmin/Musc blanc|Essayer en boutique
salle-sport|Tempo Club|Trouvez votre rythme|75 DT / mois|Cours collectifs/Musculation/Accompagnement|Réserver un essai
agence-web|Pixel Nord|Votre vitrine en ligne|Sur devis|Design/Boutique en ligne/Maintenance|Parler du projet
telephonie|Mobile Atelier|Votre mobile réparé|Sur devis|Écran/Batterie/Connectique|Demander un diagnostic
photographe|Studio Sable|Les jours précieux|Sur mesure|Portrait/Mariage/Reportage|Réserver une séance
huilerie|Domaine Nour|La récolte nouvelle|750 ml|Terroir/Extraction/Dégustation|Découvrir le domaine
pepiniere|Feuille|Un jardin à soi|Dès 15 DT|Plantes d’intérieur/Arbustes/Pots et terreau|Visiter la pépinière
apiculture|Les Ruches|Miel du printemps|250 g|Fleurs sauvages/Romarin/Eucalyptus|Passer commande
radiologie|Centre Atlas|Votre parcours au centre|Sur rendez-vous|Accueil/Examens/Retrait du dossier|Nous joindre
laboratoire|Labo Jasmin|Informations pratiques|Accueil|Horaires/Prélèvements/Remise des résultats|Nous contacter
clinique|Clinique du Parc|Préparer sa visite|Accueil|Accès/Admissions/Contact|Nous joindre
hotel|Hôtel du Parc|Le temps d’une escapade|Deux nuits|Chambres/Table du chef/Excursions|Réserver
pharmacie|Pharmacie du Parc|Votre officine de quartier|Horaires|Accès/Contact/Services|Nous joindre
assurance|Cap Assurances|À chaque étape|Sur devis|Auto/Habitation/Professionnels|Demander un entretien
informatique|Point Tech|Un parc entretenu|Sur devis|Diagnostic/Réseaux/Assistance|Nous contacter
batiment|Bâti Plus|Du plan à la remise des clés|Sur devis|Étude/Construction/Réception|Demander une visite`.split('\n').map(s=>s.split('|'));
const idx=Object.fromEntries(themes.map((s,i)=>[s[0],i]));
const content={
'immobilier':['Un séjour lumineux, ouvert sur la terrasse et le jardin.','Un espace de nuit séparé avec rangements intégrés.','La visite permet de découvrir les espaces extérieurs et les accès.'],
'fast-food':['Deux steaks grillés, cheddar fondant, oignons et sauce maison.','Pommes de terre dorées, servies avec la sauce de votre choix.','Choisissez une eau fraîche ou une citronnade pour compléter la formule.'],
'patisserie':['Feuilles fines, fruits secs et sirop léger.','Une couronne aux amandes délicatement parfumée à la rose.','Semoule dorée et cœur fondant à la pâte de dattes.'],
'restaurant':['Des légumes du marché et une vinaigrette au citron.','Poisson grillé à la commande, servi avec des légumes et du riz.','Terminez le déjeuner avec les douceurs du jour.'],
'cafe':['Expresso, capucin ou café crème, à choisir dès la commande.','Croissant pur beurre ou pain au chocolat selon la fournée.','Orange pressée ou citronnade préparée sur place.'],
'peinture-decoration':['Protection des sols et du mobilier avant le début des travaux.','Reprise des imperfections et ponçage des surfaces.','Choix de la teinte sur échantillon et contrôle à la lumière naturelle.'],
'radiologie':['Présentez-vous au secrétariat avec les documents demandés lors de la prise de rendez-vous.','Contactez le centre pour confirmer le lieu et l’heure de votre examen.','Le secrétariat vous indique quand et comment récupérer votre dossier.'],
'laboratoire':['Contactez l’accueil pour connaître les horaires de votre site.','L’équipe vous indique les documents à présenter pour votre passage.','Le délai et le mode de retrait vous sont communiqués à l’accueil.'],
'clinique':['Une entrée accessible et un point d’information dans le hall principal.','Le bureau des admissions vous accompagne dans vos démarches.','L’accueil vous oriente vers le service à joindre.'],
'formation':['Des séances en petit groupe pour travailler à son rythme.','Des exercices inspirés de situations professionnelles.','Un projet à présenter et un retour personnalisé du formateur.']};
const brief=(i,j,prod)=>{
 const [sp,brand,title,offer,list,action,main]=themes[i],id=prod==='affiches'?[0,3,1][j]:j;
 const lang=L(['Sélection','Promotion','Services','Ouverture','Rendez-vous'][id],['مختارات','عرض','خدمات','افتتاح','موعد'][id]);
 const special=['immobilier','restaurant','fast-food','patisserie','cafe'].includes(sp);
 const alternatives={
 immobilier:['La maison au patio bleu','Appartement à louer','Votre projet neuf','Portes ouvertes','Estimation de votre bien'],
 restaurant:[title,'La formule du jour','Livraison à domicile','Notre nouvelle table','Dîner en terrasse'],
 'fast-food':[title,'Le duo du soir','Livraison de quartier','Nouvelle adresse','La pause déjeuner'],
 patisserie:[title,'Coffret de douze pièces','Votre gâteau sur commande','La boutique ouvre','Précommande du week-end'],
 cafe:[title,'Formule petit déjeuner','Les pauses gourmandes','Nouvelle terrasse','Le brunch du dimanche']};
 const heading=(prod==='depliants'?[title,({radiologie:'Accès et rendez-vous',laboratoire:'Le guide du laboratoire',clinique:'Accueil et admissions',immobilier:'Nos programmes neufs'})[sp]||'Le guide pratique'] :alternatives[sp]||[title,'Offre de saison','Nos prestations','Nouvelle adresse','Rencontrons-nous'])[id];
 const activity=L(sp.replaceAll('-',' '),'خدماتنا');
 const rows=list.split('/');
 const sections=rows.map((x,k)=>x+'\n'+(content[sp]||['Découvrez notre sélection et précisez vos attentes à notre équipe.','Comparez les options disponibles selon vos préférences et votre budget.','Appelez '+brand+' pour connaître les disponibilités et les délais.'])[k]).join('\n\n');
 const selling=sp==='immobilier'?['640 000 DT','1 350 DT / mois','S+2 et S+3','Visites libres','Sur rendez-vous'][id]:id===3?'Bienvenue':offer;
 const time=sp==='immobilier'?['128 m²   •   S+3   •   La Marsa','92 m²   •   S+2   •   Tunis','Tunis   •   Sur plan','Samedi   •   10 h – 16 h','Grand Tunis'][id]:sp==='patisserie'?'Retrait le samedi':id===3?'Samedi dès 10 h':i===0?'12 h – 15 h':'Du lundi au samedi';
 const pool=de(...(SPE[sp]||[sp])),sorted=[...new Set([main,...pool].filter(Boolean))],pick=sorted[id%sorted.length];
 return {sp,i,j,id,lang,brand,main:pick,keys:[lang,heading,action,list,sp,special?'offre':'',sp==='immobilier'?'vente location appartement maison visite':''].join(' '),
 demo:{societe:brand,activite:activity,slogan:L(heading,['مختارات الموسم','عرض خاص','خدماتنا','افتتاح جديد','موعدنا'][id]),offre:L(selling,'حسب الطلب'),moment28:L(time,'من الاثنين إلى السبت'),action28:L(action,'اتصل بنا'),texte:L(sections,'خدماتنا\nاكتشفوا مجموعتنا\n\nالعروض\nاختاروا ما يناسبكم\n\nللتواصل\nاتصلوا بنا للمزيد من المعلومات')}};
};
const recipes=[
 ['burger-double-cheddar','Burgers','Burger classique/Double cheddar/Poulet grillé'],
 ['pizza-margherita','Pizzeria','Margherita/Funghi/Quatre fromages'],
 ['cappuccino-dessin-mousse','Café','Expresso/Capucin/Café crème'],
 ['couscous-agneau','Cuisine tunisienne','Couscous/Brik/Ojja'],
 ['daurade-grillee-citron','Poisson','Daurade/Loup/Calamars'],
 ['tacos-grille','Tacos','Poulet/Viande/Mixte'],
 ['wrap-chawarma','Sandwichs','Chawarma/Thon/Grillades'],
 ['patisseries-tunisiennes','Pâtisserie','Baklawa/Makroudh/Kaak'],
 ['jus-orange-et-smoothie','Bar à jus','Orange/Fraise/Citronnade'],
 ['grillades-mixtes','Grillades','Brochettes/Agneau/Merguez'],
 ['pates-fruits-de-mer','Pâtes','Penne/Spaghetti/Ravioli'],
 ['croissant-cafe','Petit déjeuner','Croissant/Tartine/Omelette'],
 ['buffet-traiteur','Traiteur','Buffet/Cocktail/Repas'],
 ['cheesecake-fruits-rouges','Desserts','Cheesecake/Mousse/Tartelette'],
 ['ojja-merguez','Spécialités','Ojja/Chakchouka/Kefta'],
 ['plateau-petit-dejeuner','Brunch','Brioche/Œufs/Pancakes'],
 ['couscous-poisson','La mer','Couscous/Loup/Daurade'],
 ['salle-restaurant-chic','Bistronomie','Velouté/Risotto/Filet'],
 ['livreur-scooter-tunis','Livraison','Menu solo/Menu duo/Menu famille']];
const fieldBook={
messagerie:['Bordereau de messagerie','وصل إرسال','transport','Dépôt de départ|Dépôt d’arrivée;Expéditeur|Téléphone;Destinataire|Téléphone;Adresse de retrait;Nb de colis|Poids (kg)|Nature;Port payé|Port dû|Contre-remboursement;Réserves','Agence|Destinataire'],
sav:['Dépôt SAV','وصل إيداع','informatique,commerce,auto','Client|Téléphone;Appareil|N° de série;Accessoires remis;État au dépôt;Panne signalée;Diagnostic demandé;Date de retrait|Avance','Technicien|Déposant'],
retour:['Bon de retour','وصل إرجاع','commerce,transport','Client|Tél.;Bon de livraison|Date de livraison;Référence|Désignation|Quantité*;Motif du retour;Décision|N° avoir','Réception|Client'],
reception:['Réception de chantier','استلام الأشغال','btp','Projet|Lot;Adresse;Maître d’ouvrage|Entreprise;Travaux réceptionnés;Réserves à lever;Échéance|Prochaine visite','Entreprise|Maître d’ouvrage'],
sortie:['Bon de sortie de stock','وصل خروج مخزون','commerce,btp,auto,agriculture','Magasin|Destination;Demandeur|Service;Référence|Article|Unité|Quantité*;Transporteur|Véhicule','Magasinier|Réceptionnaire'],
maintenance:['Fiche de maintenance','بطاقة صيانة','btp,auto,informatique','Site|Équipement;Code machine|Compteur;Intervenant|Durée;Contrôles réalisés;Pièces remplacées;État après intervention;Prochaine visite','Technicien|Responsable'],
reservation:['Bon de réservation','وصل حجز','restaurant,beaute,conseil','Client|Téléphone;Prestation|Personnes;Date prévue|Heure;Options;Montant|Acompte|Solde;Observations','Responsable|Client'],
qualite:['Fiche de contrôle qualité','بطاقة مراقبة الجودة','commerce,btp,agriculture','Lot|Fabrication;Atelier|Contrôleur;Point contrôlé|Valeur|Conformité*;Écart relevé;Action corrective|Délai','Contrôleur|Responsable']};


const lists={
 flyers:Array.from({length:38},(_,i)=>i),
 affiches:[0,1,2,3,4,5,6,7,8,9,10,11,13,14,18,19,21,22,23,26,27,28,29,30,31,32,33,34,36,41],
 depliants:[38,39,40,1,4,41,0,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,29,31,32,34,35,43]};
const articleNames=['Miel de fleurs','Dattes Deglet Nour','Farine de blé','Huile de pépins','Eau de parfum','Eau de fleur d’oranger','Biscuits maison','Harissa artisanale','Huile d’olive','Plantes aromatiques'];
const measures=['250 g','500 g','1 kg','30 ml','50 ml','250 ml','200 g','135 g','750 ml','1 pot'];
const ach=['Participation','Formation','Excellence','Mérite','Réussite','Présence','Distinction','Stage','Participation','Formation'];
const roots={etiquettes:['Ronde','Bandeau','Herbier','Médaillon','Marché','Vignette','Atelier'],boncadeaux:['Invitation','Duo','Privilège'],garanties:['Fiche','Passeport'],attestations:['Diplôme','Distinction','Honneur'],pochettes:['Clinique','Diagnostic','Dossier','Épure','Panorama','Repères'],menus:['Carte','Bistrot','Comptoir']};
const groups={
 etiquettes:['apiculture','dattes','alimentation','parfumerie','parfumerie','alimentation','patisserie','alimentation','huilerie','pepiniere'],
 boncadeaux:['hotel','esthetique','boutique','coiffure','bijouterie','fleuriste','restaurant','parfumerie','patisserie','boutique'],
 garanties:['boutique','electricien','boutique','bijouterie','services-informatiques','materiaux','boutique','pieces-auto','telephonie','boutique']};
const job=sp=>PERTINENCE.specialites[sp]?.f||'conseil';
const formList=Object.keys(fieldBook);
function install(){
 Object.entries(labels).forEach(([k,t])=>CHAMPS[k]=L(...t));
 for(const t of formList){const x=fieldBook[t];DOCS[t]=L(x[0],x[1]);TITRES[t]=DOCS[t].toUpperCase()}
 for(const k of Object.keys(names)){
 const prod=PRODUITS[k],offset=prod.designs.length;
 const fields=lists[k]?['offre','moment28','action28']:k==='etiquettes'?['mention28']:[];
 if(fields.length)prod.champs=[...prod.champs,...fields];
 const periods={flyers:5,affiches:3,depliants:2,menus:3,boncadeaux:3,etiquettes:7,garanties:2,attestations:3,pochettes:6},count=periods[k];
 for(let n=0;n<targets[k]-offset;n++){
 const i=Math.floor(n/count),j=n%count,seq=String(n+1).padStart(3,'0');
 let topic,sp,key,main,heading,example={},words='',trame=j,variant=i,ff=faces[(i+j*3)%faces.length],pal=(i+7*j)%palettes.length;
 if(lists[k]){
 const t=brief(lists[k][i],j,k);sp=t.sp;
 topic=t.lang;key=t.keys;main=t.main;example=t.demo;
 heading=L(sp.replaceAll('-',' ').replace(/^./,z=>z.toUpperCase()),t.brand)+' · '+topic;
 words=t.demo.slogan+' '+t.brand;
 if(k==='flyers'){trame=(i+j*7)%20;variant=(Math.floor(i/20)*5+j);if(!j&&i<4)ff=['oswald','dmserif','playfair','oswald'][i]}
 if(k==='affiches'){trame=(i+7*j)%15;variant=Math.floor(i/15)*3+j;pal=(pal+12)%20}
 if(k==='depliants'){trame=(i+4*j)%10;variant=Math.floor(i/10)*2+j;topic=L(j?'Guide':'Présentation',j?'دليل':'تعريف');heading=heading.split(' · ')[0]+' · '+topic}
 }else{
 topic=roots[k][j];main=P.POOLS[k]?.[i];sp=groups[k]?.[i]||(k==='pochettes'?'radiologie':'formation');
 let name=String(main||'').split('-').slice(1).join(' ');
 if(k==='menus'){
 const [ph,cat,food]=recipes[i];main='resto-'+ph;name=cat;
 sp=[0,1,5,6,18].includes(i)?'fast-food':[2,8,11,15].includes(i)?'cafe':[7,13].includes(i)?'patisserie':i===12?'traiteur':'restaurant';
 const cards=['# '+cat,...food.split('/').map((item,h)=>item+' - '+(7+h*4)+' DT'),'','# Accompagnements','Salade - 6 DT','Pommes au four - 5 DT','Légumes du jour - 7 DT','','# Boissons','Citronnade - 5 DT','Jus frais - 7 DT','Eau - 2 DT'];
 if(i===1)cards.splice(0,cards.length,'# Pizza · S / M / L','Margherita - 9 / 14 / 20 DT','Funghi - 12 / 17 / 23 DT','Quatre fromages - 13 / 19 / 26 DT','# Garnitures','Champignons - 3 DT','Thon - 4 DT','Mozzarella - 5 DT','# Boissons','Eau - 2 DT','Citronnade - 5 DT','Orange - 6 DT');
 if([2,7,8,11,13,15].includes(i))cards.splice(4,cards.length-4,'# Douceurs','Sablé aux amandes - 4 DT','Tarte au citron - 9 DT','Brioche - 5 DT','# Boissons fraîches','Citronnade - 5 DT','Jus d’orange - 6 DT','Eau - 2 DT');
 example={societe:['Le Patio','Maison Zina','Dar Selma'][j],slogan:cat,activite:L('À emporter','للأخذ'),carte:L(cards.join('\n'),'# أطباق\nطبق اليوم - 18 DT\nسلطة - 8 DT\n# المقبلات\nبريك - 5 DT\n# مشروبات\nعصير - 4 DT')};
 trame=(i+3*j)%10;variant=Math.floor(i/10)*3+j
 }
 if(k==='etiquettes'){name=articleNames[i];example={produit_nom:name,contenance:measures[i],mention28:L('Fabriqué en Tunisie','صنع في تونس'),societe:'Maison Safa',activite:L('Collection du terroir','منتجات محلية')}}
 if(k==='boncadeaux')example={valeur:[50,100,150][j]+' DT',societe:'Maison Noura',activite:L('Collection privée','مجموعة خاصة')};
 if(k==='attestations'){name=ach[i]+' · '+name;example={titre_doc:L((j===1?'Certificat':'Attestation')+' de '+ach[i].toLowerCase(),'شهادة تقدير'),societe:'Académie Carthage',activite:L('Formation et métiers','تكوين ومهن')}}
 if(k==='garanties')example={societe:'Service Plus',activite:L('Service après-vente','خدمة ما بعد البيع')};
 if(k==='pochettes'){example={societe:'Centre Atlas',activite:L('Imagerie médicale','التصوير الطبي'),societe_ar:'مركز أطلس',activite_ar:'التصوير الطبي'};pal=[4,11,15,6,9,14][j]}
 heading=name.replace(/^./,z=>z.toUpperCase())+' · '+topic;
 }
 const meta=PERTINENCE.specialites[sp];if(!meta||!P.FICHIERS.includes(main))throw Error('V28 '+k+' '+sp+' '+main);
 const style=(k==='flyers'&&i===1&&j===0)?'prestige':styles[(i+2*j)%styles.length];
 const d={id:names[k]+'Q'+seq,nom:accents(heading),photo:true,pp:k,gabarit:n+101,cfg:{ff},style,metiers:[meta.f],specialites:[sp],defaut:main,teinte:palettes[pal],v28:{i,j,n,topic,keys:[heading,words,sp,main,key||'',topic].join(' '),sp,example,trame,variant}};
 prod.designs.push(d);
 }
 }
}
function optionsDoc(m){return [...new Set([...docsUtiles(m),...formList.filter(t=>fieldBook[t][2].split(',').includes(m)),...formList])]}
function title(d,met,spec){
 if(!d.v28)return d.nom;
 const sp=spec&&job(spec)===met&&lists[d.pp]?spec:d.v28.sp;
 const name=window.TC_METIERS?.specialites.find(x=>x.slug===sp)?.[ar?'ar':'fr'];
 return name&&lists[d.pp]?name+' · '+d.v28.topic:d.nom
}
function selection(e){
 const d=e.design,k=d?.pp;if(!['flyers','affiches','depliants'].includes(k))return null;
 const spec=e.spe28===undefined?specialite:e.spe28;
 if(!spec||job(spec)!==e.metier||!SPE[spec])return null;
 return de(...SPE[spec]);
}
function pick(e,rank){
 const d=e.design;
 if(!d||e.photo)return null;
 if(d.v28&&d.pp==='menus'){
 const u=d.v28.i,groups=[[0,1,5,6,18],[2,8,11,15,13],[7,13,11,2],[3,4,9,10,12,14,16,17]];
 const other=groups.find(x=>x.includes(u))||groups[3];
 const rest=[u,...other.filter(x=>x!==u)];
 return 'resto-'+recipes[rest[rank%rest.length]][0]
 }
 let l=selection(e);
 if(!l?.length&&d.v28&&lists[d.pp])l=[...new Set([d.defaut,...de(...SPE[d.v28.sp])])];
 if(!l?.length)return null;
 const anchor=l.indexOf(d.defaut),ix=anchor>=0?anchor:d.v28?d.v28.j+d.v28.i:d.gabarit-1;
 return l[(ix+rank)%l.length];
}
function examples(d,e){
 const t=d?.v28;if(!t)return {};
 const s=e.spe28===undefined?specialite:e.spe28;
 if(s&&s!==t.sp&&lists[d.pp]&&job(s)===e.metier){
 if(idx[s]!==undefined)return brief(idx[s],t.j,d.pp).demo;
 return {slogan:L(['Notre sélection','Offre du moment','Nos services','Ouverture','Sur rendez-vous'][t.j],'خدماتنا'),offre:L('Nous consulter','اتصل بنا'),action28:L('Nous contacter','اتصل بنا'),moment28:L('Du lundi au samedi','من الاثنين إلى السبت')};
 }
 return t.example
}
function fill(d,e,f){
 if(!d.v28||e.sansExemples)return;
 const skip=memo.propres?.[d.pp]?.masques||[],over=memo.propres?.[d.pp]?.textes||{};
 for(const [k,v] of Object.entries(examples(d,e)))if(!(k in (e.champs||{}))&&!skip.includes(k)&&!over[k]?.trim()&&!(k in (e.tc26Trial||{})))f[k]=v;
}
function fields(p,d){return d.v28?p.champs:p.champs.filter(k=>!labels[k])}
function order(list,k,s,m){
 if(!names[k])return;
 const score=d=>{
 if(!d.v28)return -1;
 const {sp,j,i}=d.v28;
 if(s&&sp===s)return 300-j;
 if(m!=='tous'&&d.metiers.includes(m))return 200-j;
 if(k==='flyers')return 120-j*10-(i>=4?5:0)-i/100;
 if(['pochettes','etiquettes','attestations','garanties','boncadeaux'].includes(k))return 100-((j-i%roots[k].length+roots[k].length)%roots[k].length)*20-i;return 100-j-(i%5)*.07-i*.01;
 };
 list.sort((a,b)=>score(b)-score(a)||a.v28?.n-b.v28?.n||0)
}
let focusKey='',focusTopic='';
function tools(k,P,m,s,search,draw){
 const id='tc28-themes',old=document.getElementById(id);
 if(!names[k]){old?.remove();focusKey='';focusTopic='';return ''}
 const stamp=[k,m,s].join('|');
 if(stamp!==focusKey){focusKey=stamp;focusTopic=''}
 const box=old||el('div',{id,class:'tc28-themes',role:'group','aria-label':L('Objectif du modèle','الهدف')});
 if(!old)search.closest('label')?.after(box);
 if(!box.isConnected)search.after(box);
 const options=[...new Set(P.designs.map(d=>d.v28?.topic).filter(Boolean))];
 box.replaceChildren(...['',...options].map(t=>el('button',{type:'button','aria-pressed':String(focusTopic===t),onclick:()=>{focusTopic=t;draw()}},t||L('Tout voir','الكل'))));
 return focusTopic
}
// Feuillets autocopiants : les 100 en-têtes et options d’impression restent communs.
function documentBody(type,g,h,x1,x2,y){
 if(!fieldBook[type])return '';
 const {H,m,k,c}=g, area=H-m-(h.pied||0)-y, rows=fieldBook[type][3].split(';'),w=x2-x1;
 let s='',cy=y+4*k;
 const pitch=(area-26*k)/(rows.length+(rows.some(r=>r.endsWith('*'))?3:0));
 const edge=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="${k*.26}"/>`;
 let row=0; for(let r of rows){row++;
 const grid=r.endsWith('*'),cols=r.replace('*','').split('|'),cw=w/cols.length;
 cols.forEach((v,j)=>{
 const x=x1+j*cw;
 s+=edge(x,cy,cw,pitch*(grid?4:1))+txt(x+2*k,cy+4.5*k,v,2.85*k,{bold:true,fill:c,max:cw-4*k}).replace('<text ','<text data-tc28field="r'+row+'c'+j+'" ');
 if(grid){for(let t=0;t<4;t++){const yy=cy+6.8*k+t*(pitch*4-6.8*k)/4;s+=`<path d="M${x} ${yy}h${cw}" fill="none" stroke="${c}" stroke-width="${k*.21}"/>`}}
 });
 cy+=pitch*(grid?4:1)
 }
 fieldBook[type][4].split('|').forEach((t,j)=>s+=txt(j?x2:x1,cy+6*k,t,3*k,{fill:c,bold:true,anchor:j?'end':'start'}));
 return s
}


// Composition vectorielle, coordonnées exprimées dans le format virtuel du produit.
function draw(f,c,a,cfg,e,face){
 const d=e.design,{i,j,n,trame:v,variant:b}=d.v28,k=d.pp,back=face==='verso';
 const fg=surFond(c),ac=surFond(a),wht='#FFFFFF',hue=pale(c,.936),dk=surFond(c)==='#FFFFFF'?c:fonce(c,.55),ff=POLICES[cfg.ff]||MS,body=POLICES.montserrat;
 let svg='';
 const out=(W,H)=>({Z:{W,H},svg});
 const R=(x,y,w,h,col,r=0,opacity=1)=>svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col}" opacity="${opacity}"/>`;
 const line=(x,y,x2,y2,col,lw=.55,op=1)=>svg+=`<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${lw}" opacity="${op}"/>`;
 const circ=(x,y,r,col)=>svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
 const T=(x,y,t,s,m,col=dk,w=500,al='start',font=body,ls=0)=>{
 if(!t||!String(t).trim())return;
 const str=String(t).trim().replace(/\s+/g,' '),arab=/[\u0600-\u06ff]/.test(str);
 const scales=typeof memo!=='undefined'?+(memo.taille||1):1;
 const target=Math.min(s,Math.max(s*.71,m/(Math.max(str.length,1)*.59)));
 const sz=Math.min(s*1.085,target*scales),raw=tx(1,str)||1;
 const attrs={w,ff:arab?POLICES.cairo:font,fill:col,anchor:al,max:m,ls:arab?0:ls};
 const len=str.split('').reduce((sum,z)=>sum+(/[MW@%ŒÆ]/.test(z)?.99:/[iIl1j r.:’|]/.test(z)?.34:/[A-ZÀ-Ü]/.test(z)?.76:.61),0);
 let tag=tc(x,y,str,sz/raw,attrs);
 if(!tag.includes('textLength=')&&(len*sz+ls*str.length)>m*.97)tag=tag.replace('<text ',`<text textLength="${m}" lengthAdjust="spacingAndGlyphs" `);
 if(t===f.offre||t===f.action28||t===f.moment28||t===f.mention28){
 const key=Object.keys(labels).find(key=>f[key]===t);if(key)tag=tag.replace('<text ','<text data-tc28="'+key+'" ')
 }
 svg+=tag;
 };
 const C=(x,y,t,s,m,col,w=700,font=ff,ls=0)=>T(x,y,t,s,m,col,w,'middle',font,ls);
 const im=(x,y,w,h,r=0,rank=0,forme)=>{svg+=photo(e,x,y,w,h,{r,rang:rank,forme})};
 const arch=(x,y,w,h)=>im(x,y,w,h,0,0,`<path d="M${x} ${y+h}V${y+h*.5}C${x} ${y-h/6} ${x+w} ${y-h/6} ${x+w} ${y+h*.5}V${y+h}Z"/>`);
 const stamp=(x,y,r,col=dk)=>{if(!f.sansLogo&&(f.societe||f.logo))svg+=monogramme(f,x,y,r,col,{initiales:true,fond:col===wht&&!!f.logo})};
 function brand(x,y,w,col=dk,sz=6){
 const has=!f.sansLogo&&(f.societe||f.logo),dx=has?sz*2.9:0;
 if(has)stamp(x+sz*1.09,y,sz*1.09,col);
 T(x+dx,y+(f.activite?-.1:1.9),f.societe,sz,w-dx,col,750,'start',body);
 T(x+dx,y+sz*.94,f.activite,sz*.66,w-dx,col,500);
 }
 const words=(t,lim,max=2)=>{
 const a1=String(t||'').trim().split(/\s+/).filter(Boolean),rows=[];
 let str='';for(const p of a1){if(str&&(str+' '+p).length>lim&&rows.length<max-1){rows.push(str);str=''}str+=(str?' ':'')+p}if(str)rows.push(str);return rows
 };
 function headline(x,y,w,h,col,center=false,sz=21,t=f.slogan,max=2){
 const rows=words(t,Math.floor(w/(sz*.53)),max);
 const size=Math.min(sz,h/(rows.length*1.15||1));
 const before=svg.length;rows.forEach((u,a1)=>T(x+(center?w/2:0),y+h/2+(a1-(rows.length-1)/2)*size*1.15+size*.33,u,size,w,col,750,center?'middle':'start',ff))
 if(t===f.slogan||t===maj(f.slogan))svg=svg.slice(0,before)+svg.slice(before).replaceAll('<text ','<text data-tc28="slogan" ')
 }
 function bodycopy(x,y,w,t,sz,col,limit,al='start'){
 const A=words(t,Math.floor(w/(sz*.55)),limit);
 A.forEach((u,q)=>T(al==='middle'?x+w/2:x,y+q*sz*1.39,u,sz,w,col,450,al))
 }
 const idnum=(x,y,col=dk)=>svg+=numeroImp(txt(x,y,'N° '+String(e.numero||'0001').padStart(4,'0'),5,{bold:true,anchor:'end',fill:col,max:55}));
 const join=(...t)=>t.filter(Boolean).join('   ·   ');
 const info=join(f.site,f.email),B=blocs(f),tagline=B.map(z=>z.t).slice(0,3).join('   /   ');
 const infoBar=(y,base=c,txtcol=fg)=>{
 R(0,y,210,298-y,base);
 if(b%3===0){
 T(11,y+12,f.action28,6.4,100,txtcol,700);T(11,y+25,f.tel,9,100,txtcol,750,'start',ff);
 T(199,y+12,f.adresse,4.3,82,txtcol,500,'end');T(199,y+24,info,4,83,txtcol,500,'end')
 }else if(b%3===1){
 C(105,y+14,join(f.action28,f.tel),7.5,186,txtcol);
 C(105,Math.min(y+26,292),join(f.adresse,info),4.3,184,txtcol,450,body)
 }else{
 T(11,y+13,f.adresse,4,94,txtcol,500);T(11,y+24,info,4,94,txtcol,500);
 R(110,y+5,90,25,a,9);
 C(155,y+15,f.action28,4.3,80,ac,650,body);C(155,y+25,f.tel,7,79,ac)
 }
 };
 const mosaic=(x,y,w,h,mode)=>{
 switch(mode%10){
 case 0:im(x,y,w,h);break;
 case 1:im(x,y,w*.65-1,h);im(x+w*.65+1,y,w*.35-1,h*.56-1,0,1);im(x+w*.65+1,y+h*.56+1,w*.35-1,h*.44-1,0,2);break;
 case 2:arch(x,y,w,h);break;
 case 3:im(x,y,w*.5-1,h,0,1);im(x+w*.5+1,y,w*.5-1,h);break;
 case 4:im(x,y,w,h,0,0,`<polygon points="${x},${y} ${x+w},${y} ${x+w},${y+h*.86} ${x},${y+h}"/>`);break;
 case 5:im(x,y,w,h,h*.24);break;
 case 6:im(x,y,w,h,0,0,`<ellipse cx="${x+w/2}" cy="${y+h/2}" rx="${w/2}" ry="${h/2}"/>`);break;
 case 7:im(x,y,w*.32,h-10,3,1);im(x+w*.32+2,y+10,w*.68-2,h-10,3);break;
 case 8:im(x,y,w,h,4);circ(x+w*.81,y+h*.70,Math.min(w*.17,h*.28),wht);
 {let r=Math.min(w*.16,h*.265);im(x+w*.81-r,y+h*.70-r,2*r,2*r,r,1)}break;
 default:im(x,y,w,h,0,0,`<polygon points="${x},${y+h*.14} ${x+w},${y} ${x+w},${y+h} ${x},${y+h}"/>`);
 }};
 if(k==='flyers'||k==='affiches'){
 const poster=k==='affiches',H=poster?297:210*210/148;
 const price=(x,y,w,col,align='start',sz=13)=>T(x,y,f.offre,sz,w,col,800,align,ff);
 const ticket=(x,y,r)=>{
 if(!f.offre)return;
 circ(x,y,r,a);svg+=`<circle cx="${x}" cy="${y}" r="${r-2}" fill="none" stroke="${ac}" stroke-width=".45"/>`;
 C(x,y+3.6,f.offre,12,1.69*r,ac)};
 if(back){
 const ii=(v+b)%5,wide=ii===2||ii===4;
 R(0,0,210,H,ii===1?hue:wht);
 if(ii===0||ii===1){im(0,0,210,85,0,1);R(0,51,210,34,c);brand(12,68,183,fg,7)}
 if(ii===2){R(0,0,210,73,c);brand(12,20,182,fg,7);C(105,55,f.slogan,13,185,fg)}
 if(ii===3){im(11,12,75,65,5,1);brand(96,30,101);headline(96,44,101,31,dk,false,11)}
 if(ii===4){R(0,0,52,264,c);im(9,12,84,62,31,1);brand(101,40,98)}
 const contents=B.slice(0,4);if(B.length>4)contents[3]={...contents[3],r:join(contents[3].r,...B.slice(4).map(o=>o.t+' '+o.r))};
 contents.forEach((q,p)=>{
 const x=ii===4?59:12,tw=197-x,yy=97+p*39;
 if(ii===1){R(x-2,yy-7,tw+4,36,wht,4)}
 if(ii===3||ii===0)line(x,yy+29,198,yy+29,c,.43,.28);
 if(ii===4)C(25,yy+9,'0'+(p+1),14,36,fg);
 else if(ii!==3){R(x,yy-5,16,16,c,ii===2?2:8);C(x+8,yy+5,'0'+(p+1),5.7,13,fg)}
 const dx=ii>2?0:21;
 T(x+dx,yy+1,q.t,6.8,tw-dx,dk,750,'start',ff);
 bodycopy(x+dx,yy+10,tw-dx,q.r,4.45,dk,3)
 });
 T(12,257,join(f.offre,f.moment28),5.3,184,dk,700);infoBar(264);return out(210,H)
 }
 if(poster){
 const mode=v%5,x=12,r=b%2;
 R(0,0,210,H,mode===3?c:hue);
 if(mode===0){
 mosaic(0,0,210,171,(Math.floor(v/5)*3+b)%10);
 R(0,170,210,93,c);headline(11,175,188,52,fg,r,26);
 T(12,247,f.moment28,7,108,fg,700);price(198,248,70,fg,'end');
 R(9,9,120,24,wht,2);brand(14,21,110)
 }else if(mode===1){
 R(0,0,210,109,c);brand(12,18,185,fg);headline(11,33,188,71,fg,r,29);
 mosaic(0,109,210,123,(v+b)%10);R(0,232,210,31,a);C(105,252,join(f.moment28,f.offre),11,188,ac)
 }else if(mode===2){
 R(0,0,210,263,wht);brand(11,18,185);
 mosaic(11,36,188,141,(b+v)%10);ticket(166,154,24);headline(11,180,188,56,dk,true,23);
 C(105,251,f.moment28,7.3,185,dk,650,body)
 }else if(mode===3){
 im(80,0,130,263);brand(8,21,65,fg,5.2);
 headline(9,47,63,95,fg,false,16,f.slogan,4);
 R(8,157,114,35,a,3);price(15,180,99,ac,'start',17);C(40,220,f.moment28,6,63,fg);
 line(10,237,65,237,a,2)
 }else{
 im(0,0,210,263);R(11,11,188,34,c);brand(18,28,171,fg);
 R(11,147,188,107,wht,v===9?12:0);headline(18,155,174,58,dk,true,25);
 R(18,220,174,26,a,10);C(105,237,join(f.offre,f.moment28),8.4,161,ac)
 }
 if(tagline){R(0,259,210,10,wht);C(105,266,tagline,4.5,190,dk,600,body)}
 infoBar(269,mode===3?a:c,mode===3?ac:fg);
 return out(210,H)
 }
 // Vingt directions de recto, découpes et séquences de lecture modulables.
 const shape=(b+v)%10;
 R(0,0,210,H,hue);
 if(v===0){
 im(0,0,210,224);R(0,0,210,28,c);brand(10,14,188,fg,5.8);
 R(0,28,210,61,hue,0,.91);headline(10,29,190,57,dk,true,24,maj(f.slogan));
 ticket(177,115,23);
 R(0,221,210,43,c);C(105,237,tagline,6,188,fg,700,body);C(105,252,f.moment28,5,186,fg,500,body);
 infoBar(264,a,ac);
 }else if([1,2,3,4,5].includes(v)){
 const mid=v===2||v===5,first=v===1||v===4,dark=v===4||v===5,bg=dark?c:hue,tx1=dark?fg:dk;
 R(0,0,210,264,bg);brand(11,16,188,tx1,5.8);
 if(first){mosaic(10,32,190,127,shape);headline(10,162,190,47,tx1,mid,20)}
 else{headline(11,30,188,48,tx1,mid,23,v===3?maj(f.slogan):f.slogan);mosaic(10,81,190,128,shape)}
 line(11,213,199,213,tx1,.6,.6);T(11,226,tagline,5.5,187,tx1,650);
 T(11,249,f.moment28,5.4,102,tx1,550);price(199,250,79,tx1,'end',12);infoBar(264,dark?a:c,dark?ac:fg)
 }else if(v<10){
 const right=v===6||v===8,tx1=v%2?dk:fg,base=v%2?hue:c,
 xx=right?9:125,ox=right?93:0;
 R(0,0,210,264,base);mosaic(ox,0,117,264,shape);brand(xx,22,75,tx1,5.4);
 headline(xx,42,75,84,tx1,false,15.2,f.slogan,4);
 line(xx,136,xx+38,136,a,2.4);bodycopy(xx,154,73,tagline,5,tx1,4);
 R(xx-3,193,82,30,a,3);price(xx+38,213,74,ac,'middle',12);
 T(xx,245,f.moment28,4.7,74,tx1,600);infoBar(264,v%2?c:wht, v%2?fg:dk)
 }else if(v<15){
 const align=v%2===0,ox=align?12:35,base=align?c:wht,co=align?fg:dk;
 if(v===11||v===13){R(0,0,210,264,c);im(0,0,210,155);line(0,157,210,157,a,3)}else im(0,0,210,264);R(11,11,145,27,wht,2);brand(16,24,133);
 R(ox,138,163,118,base,v===12?15:1);R(ox+10,148,27,2,a);
 headline(ox+10,154,143,43,co,v===14,17);
 T(ox+10,209,tagline,4.9,142,co,600);
 price(ox+10,238,65,co);T(ox+152,237,f.moment28,4.6,69,co,500,'end');
 if(v>=13)line(ox+10,218,ox+152,218,a,1);
 infoBar(264)
 }else{
 R(0,0,210,264,wht);R(0,0,210,97,c);brand(11,18,186,fg);
 headline(11,36,188,51,fg,v%2,24);mosaic(9,93,192,114,shape);
 if(v%2){ticket(170,199,22);T(11,224,f.moment28,6.2,129,dk,700)}
 else{price(10,230,84,dk);T(198,229,f.moment28,5.3,97,dk,550,'end')}
 C(105,250,tagline,5.5,188,dk,600,body);infoBar(264,c,fg)
 }
 return out(210,H)
 }


 if(k==='depliants'||k==='menus'){
 const menu=k==='menus',isAlt=(v+b)%2,PW=99,cut=(z)=>z*PW;
 const alt=isAlt?c:hue,contrast=isAlt?fg:dk;
 const fold=()=>{svg+=pliV(99,210)+pliV(198,210);return out(297,210)};
 if(back){
 let groups=[[],[],[]];
 if(menu){
 const arr=(f.carte||'').split('\n').map(z=>z.trim()).filter(Boolean);
 let sections=[];
 for(const t of arr){if(!sections.length||/^#|:$/.test(t))sections.push([]);sections.at(-1).push(t)}
 if(sections.length===3&&Math.max(...sections.map(s=>s.length))<=14)groups=sections;
 else{
 const size=Math.max(1,Math.ceil(arr.length/3));let jx=0;
 for(const sec of sections){
 if(jx<2&&groups[jx].length&&groups[jx].length+sec.length>Math.max(3,size*1.18))jx++;
 for(const t of sec){if(jx<2&&groups[jx].length>=size+1)jx++;groups[jx].push(t)}
 }}
 }
 for(let l=0;l<3;l++){
 const x=cut(l),mx=x+49.5,inv=(l+v)%3===0,bg=inv?c:(l+b)%2?wht:hue,co=inv?fg:dk;
 R(x,0,99,210,bg);
 const mode=(v+b+l)%4,hi=mode===0?75:mode===1?54:mode===2?68:42;
 const rank=menu?l:l+1;if(mode===2)im(x+20,9,59,56,28,rank);else if(mode===1)im(x+7,8,85,42,3,rank);else im(x,0,99,hi-3,0,rank);
 R(x+8,hi+3,21,1.45,a);
 if(menu){
 const lines=groups[l],step=Math.min(12.7,(192-hi-8)/(lines.length+0.55));
 lines.forEach((t,h)=>{
 const y=hi+13+h*step;
 if(/^#|:$/.test(t))T(x+8,y,t.replace(/^#\s*|:$/g,''),Math.min(6.4,step*.69),83,co,750,'start',ff);
 else{
 const split=t.match(/^(.*?)\s*(?:-|–|\||;)\s*([\d.,]+(?:\s*\/\s*[\d.,]+)*\s*(?:DT|TND|د\.?ت)?)\s*$/);
 const sz=Math.min(4.15,step*.58);
 T(x+8,y,split?split[1]:t,sz,split?53:82,co);
 if(split)T(x+91,y,split[2],sz,27,co,750,'end');
 line(x+8,y+step*.32,x+91,y+step*.32,co,.25,.34)
 }
 })
 }else{
 const u=B[l]||{};
 T(x+8,hi+20,u.t,7.4,83,co,750,'start',ff);
 const content=join(u.r,...(l===2?B.slice(3).map(a=>a.t+' '+a.r):[]));
 bodycopy(x+8,hi+34,83,content,4.05,co,Math.floor((175-hi-34)/5.63));
 if(u.t)T(x+8,182,'0'+(l+1),14,65,co,700,'start',ff)
 }
 T(x+8,201,l===1?f.tel:l===2?f.site:f.societe,3.9,83,co,600)
 }return fold()
 }
 // Extérieur. À plat les volets suivent l’ordre rabat, dos, première de couverture.
 R(0,0,99,210,hue);R(99,0,99,210,alt);R(198,0,99,210,v%2?c:wht);
 const ha=(menu?[92,102,79,81]:[85,105,68,94])[b%4];
 if(b%2)im(7,8,85,ha-8,4,1);else im(0,0,99,ha,0,1);
 T(8,ha+17,menu?f.activite:B[0]?.t,6.3,82,dk,750,'start',ff);
 bodycopy(8,ha+30,83,menu?f.slogan:B[0]?.r,4.5,dk,6);
 line(8,178,91,178,a,1.7);T(8,194,menu?f.tel:f.moment28,5,83,dk,700);
 if(v%3===0)im(99,0,99,54,0,2);else if(v%3===1){for(const t of [-9,0,9])circ(148.5+t,31,2.4,a)}
 stamp(148.5,71,9,contrast);
 C(148.5,94,f.societe,7.2,81,contrast);C(148.5,105,f.activite,4.1,80,contrast,500,body);
 line(130,116,167,116,contrast,.55,.6);
 [f.adresse,f.email,f.site].forEach((t,l)=>C(148.5,130+l*10,t,4.25,83,contrast,450,body));
 R(107,165,83,32,a,v%3===0?16:2);
 C(148.5,178,menu?L('Commandes','الطلبات'):f.action28,4.4,74,ac,650,body);
 C(148.5,190,f.tel,6.8,74,ac);
 const tint=v%2?fg:dk;
 const panel=v%5,px=247.5;
 if(panel===0){im(198,0,99,210);R(204,98,87,102,c,3,.95);brand(211,114,73,fg,5.1);headline(210,129,75,45,fg,true,11.5,f.slogan,3);C(px,188,menu?f.activite:f.offre,6,72,fg)}
 else if(panel===1){brand(205,18,85,tint,5.2);arch(205,36,85,94);headline(205,135,85,47,tint,true,12,f.slogan,3);C(px,195,menu?f.activite:f.offre,5.4,82,tint)}
 else if(panel===2){im(198,0,99,108);R(198,108,99,4,a);headline(205,119,85,37,tint,false,12);T(205,167,menu?f.activite:f.offre,6,84,tint,650);brand(205,192,85,tint,5.3)}
 else if(panel===3){brand(205,18,84,tint,5.35);headline(205,34,85,40,tint,true,12);im(205,83,85,85,43);C(px,191,menu?f.activite:f.offre,6.2,81,tint)}
 else{headline(205,10,85,44,tint,false,13);mosaic(198,61,99,96,b%2?4:1);T(205,171,menu?f.activite:f.offre,5.4,84,tint,700);brand(205,191,84,tint,5.2)}
 return fold()
 }
 if(k==='etiquettes'){
 const base=j%2?hue:wht;
 R(0,0,200,140,base);
 const logoSize=f.sansLogo?0:9;
 const frame=(m,col,r)=>svg+=`<rect x="${m}" y="${m}" width="${200-2*m}" height="${140-2*m}" rx="${r}" fill="none" stroke="${col}" stroke-width=".8"/>`;
 const cap=(x,y,w,col)=>{C(x,y,f.produit_nom,12,w,col);C(x,y+13,f.mention28,5.6,w,col,500,body)};
 const weight=(x,y)=>{R(x-29,y-10,58,15,c,j%2?0:7.5);C(x,y,f.contenance,6.3,51,fg,700,body)};
 if(j===0){frame(5,c,4);im(11,14,81,81,40);brand(101,24,86,dk,5.2);cap(144,60,85,dk);weight(144,96)}
 if(j===1){R(0,0,200,34,c);brand(12,17,111,fg);T(189,20,f.contenance,7,57,fg,650,'end');im(9,42,70,70);cap(136,74,103,dk);line(90,97,184,97,a,1.4)}
 if(j===2){frame(5,c,1);frame(8,c,1);im(71,12,58,58,10);stamp(27,25,logoSize);C(100,82,f.societe,6,155,dk,700,body);C(100,100,f.produit_nom,12,163,dk);C(100,112,join(f.mention28,f.contenance),5.6,168,dk,500,body)}
 if(j===3){R(0,0,200,140,c);circ(100,40,32,wht);im(74,14,52,52,26);stamp(23,24,logoSize,fg);C(100,86,f.produit_nom,12.7,175,fg);C(100,100,join(f.societe,f.contenance),6.4,175,fg,600,body);C(100,112,f.mention28,5.2,170,fg,450,body)}
 if(j===4){R(112,0,88,140,hue);im(116,24,80,80,5);brand(10,22,94,dk,5.6);cap(55,61,94,dk);weight(55,99)}
 if(j===5){R(0,0,72,140,c);im(6,31,75,75,6);brand(90,24,101);cap(140,61,99,dk);weight(140,99)}
 if(j===6){frame(5,dk,11);im(12,13,66,66,3);brand(88,24,97,dk,6);T(88,47,f.mention28,5.4,96,dk,500);weight(117,70);C(100,102,f.produit_nom,13.5,170,dk)}
 if(j===5)C(135,126,join(f.activite,f.adresse,f.tel),5.3,113,dk,500,body);else C(100,126,join(f.activite,f.adresse,f.tel),5.3,169,j===3?fg:dk,500,body);
 return out(200,140)
 }
 if(k==='boncadeaux'){
 const w=294,h=140,txt=L('BON CADEAU','قسيمة هدية');
 if(back){
 R(0,0,w,h,hue);R(0,0,8,h,c);brand(20,20,169);
 T(20,51,L('Pour','إلى'),5.7,50,dk,700);line(51,52,189,52,dk,.46);
 T(20,69,L('De la part de','من طرف'),5.5,55,dk,700);line(68,70,189,70,dk,.46);
 bodycopy(20,88,168,f.conditions,4.5,dk,4);
 R(204,0,90,140,c);C(249,38,txt,6.1,77,fg);C(249,70,f.valeur,13,72,fg);C(249,100,f.tel,6.3,78,fg);
 T(20,129,join(f.adresse,f.site),4.8,174,dk,500);
 }else{
 const x=j===0?124:j===1?13:65;
 if(j===2){im(0,0,w,h);R(x-5,9,174,122,wht,6,.97)}
 else{R(0,0,w,h,j===0?c:hue);im(j===0?0:183,0,111,h)}
 const col=j===0?fg:dk;
 brand(x+7,29,149,col,6.8);T(x+8,63,txt,14.5,145,col,700,'start',ff,.67);
 line(x+8,73,x+59,73,a,1.8);T(x+8,104,f.valeur,19,145,col,700,'start',ff);
 idnum(x+152,122,col)
 }
 return out(w,h)
 }
 if(k==='attestations'){
 const x=j===1?134:j===2?81:105;
 R(0,0,210,148,wht);
 if(!j){im(0,0,210,148);R(33,15,144,118,wht,1,.91)}
 else{im(j===1?0:162,0,48,148);R(j===1?49:159,0,2,148,a);line(x-61,9,x+61,9,c);line(x-61,139,x+61,139,c)}
 if(j){
 const cx=j===1?24:186,cy=i%2===0?46:102;
 R(cx-24,0,48,148,c,0,.82);
 for(let n=0;n<12;n++){const o=n*Math.PI/6;line(cx+Math.cos(o)*15,cy+Math.sin(o)*15,cx+Math.cos(o)*19,cy+Math.sin(o)*19,a,.75)}
 circ(cx,cy,12.2,a);circ(cx,cy,11,c);
 stamp(cx,cy,8,fg);
 for(const t of [1,-1])line(cx,cy+t*23,cx,t===1?142:6,a,.5);
 }else{stamp(x,26,7,dk)}
 if(j)for(const t of [-1,1])line(x+t*6,25,x+t*29,25,a,1.2);
 C(x,42,f.societe,5.5,118,dk,700,body);
 C(x,49,f.activite,3.55,118,dk,500,body);
 C(x,67,f.titre_doc,10.2,125,dk,700,ff);
 C(x,79,L('Décerné à','تمنح إلى'),4.3,117,dk,500,body);
 line(x-57,93,x+57,93,c,.48);
 T(x-57,103,L('Pour','في'),3.8,21,dk,600);line(x-41,104,x+57,104,dk,.28);
 T(x-57,118,L('Lieu et date','المكان والتاريخ'),3.7,38,dk,500);
 T(x+57,118,L('Signature et cachet','الإمضاء والختم'),3.7,48,dk,500,'end');
 return out(210,148)
 }
 if(k==='garanties'){
 R(0,0,210,296,wht);
 if(j===0){im(0,0,210,94);R(0,94,210,33,c);brand(13,110,180,fg,7)}
 else{R(0,0,210,126,hue);im(114,10,86,103,5);brand(11,33,97,dk,6.5);line(12,57,53,57,a,2);T(12,80,f.tel,7,90,dk,700)}
 T(13,148,L('GARANTIE','شهادة الضمان'),11,102,dk,700,'start',ff);
 idnum(196,148);
 [L('Client','الحريف'),L('Produit','المنتج'),L('Marque et modèle','العلامة والطراز'),L('N° de série','الرقم التسلسلي'),L('Date d’achat','تاريخ الشراء'),L('Durée de garantie','مدة الضمان')].forEach((label,z)=>{
 T(13,166+z*14,label,5,60,dk,550);line(75,167+z*14,196,167+z*14,c,.42)});
 T(13,253,L('Signature et cachet','الإمضاء والختم'),4.4,75,dk);
 line(12,273,198,273,a,.85);
 C(105,282,join(f.adresse,f.tel),4.7,184,dk,650,body);
 C(105,290,info,4,184,dk,500,body);
 return out(210,296)
 }
 if(k==='pochettes'){
 const fmt=FMT_POCHETTE[fmtPochette(e)],hh=210*fmt.H/fmt.W;
 const y0=hh*.52,m=15;
 if(j===0){im(13,13,184,hh-26,3);R(16,16,178,hh-32,wht,2,.79)}
 if(j===1||j===2){im(j===1?14:138,14,58,y0-28,5);R(j===1?75:132,15,1.35,y0-29,a)}
 if(j===3){im(14,15,182,56);R(14,71,182,3,a)}
 if(j===4){im(13,13,184,y0-25);R(23,23,164,y0-45,wht,2,.91)}
 if(j===5){im(14,hh-70,182,54);R(14,hh-70,182,54,wht,0,.82);R(14,15,182,6,c)}
 // Signatures vectorielles, marges adaptées aux pochettes déjà montées.
 const cross=(x,y,r,color)=>{R(x-r,y-r/3,2*r,2*r/3,color,.6);R(x-r/3,y-r,2*r/3,2*r,color,.6)};
 const trace=(x,y,size,col)=>{svg+='<path d="M0 0H18L22 -6L27 7L32 -19L38 16L42 0H62" transform="translate('+x+' '+y+') scale('+size+')" fill="none" stroke="'+col+'" stroke-width="1.4" stroke-linejoin="round"/>'};
 if(j===1||j===2){const x=j===1?14:138;R(x,14,58,y0-28,c,5,.92);cross(x+29,45,11,fg);trace(x+5,93,.78,a)}
 if(j===0){for(const x of [24,186])cross(x,27,6,dk);R(19,hh-57,172,2,a)}
 if(j===3){R(14,15,182,56,c,0,.86);trace(38,46,1.18,fg);cross(157,43,13,a)}
 if(j===4){for(const x of [34,176]){R(x,41,1,51,c);circ(x,41,3,a);circ(x,92,3,c)}}
 if(j===5){trace(28,hh-39,.57,dk);line(20,hh-53,190,hh-53,c,1)}
 const mx=j===1?136:j===2?74:105,off=j===3?64:22,tw=j===1||j===2?104:151;
 stamp(mx,off+19,11,dk);C(mx,off+44,f.societe,8,tw,dk);C(mx,off+56,f.activite,5.1,tw,dk,500,body);
 C(mx,off+69,f.societe_ar,6.4,tw,dk);C(mx,off+80,f.activite_ar,4.8,tw,dk,500,body);
 const top=j===3?Math.max(y0,152):j===5?119:y0;
 line(19,top,191,top,c,1.1);
 const fields=[['Patient','المريض'],['Examen','الفحص'],['Date','التاريخ'],['Médecin','الطبيب']];
 fields.forEach(([t,u],z)=>{const py=top+15+z*16;T(19,py,t,4.6,37,dk,650);line(55,py,154,py,c,.4);T(191,py,u,4.7,33,dk,600,'end')});
 C(j===5?128:105,hh-39,join(f.tel,f.site),5.5,j===5?118:169,dk,700,body);C(105,hh-27,join(f.adresse,f.email),4.45,172,dk,500,body);
 return out(210,hh)
 }
 throw new Error('V28 '+k)
}
return {title,draw,install,optionsDoc,documentBody,fill,order,tools,fields,selection,pick,examples,targets,fieldBook};
})();

