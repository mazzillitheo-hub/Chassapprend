/* Compléments de décembre 2026 : nouvelles questions et passages de leçon, rangés dans les leçons existantes.
   Identifiants PERMANENTS (suite de la numérotation de chaque leçon) : ne jamais renuméroter ni réattribuer. */
(function(){
const add=(tid,sid,L,Q)=>{const t=(window.DATA||[]).find(x=>x.id===tid),s=t&&t.subs.find(x=>x.id===sid);if(!s)return;
  if(L&&L.length){const i=s.L.findIndex(l=>l.startsWith('!'));s.L.splice(i<0?s.L.length:i,0,...L)}
  s.Q.push(...Q.map(q=>Object.assign({a:1},q)))};

/* ---------- Faune ---------- */
add('faune','grand',[
"## Les mots du grand gibier",
"- Sanglier : laie (femelle), marcassin (rayé, jusqu’à 6 mois environ), bête rousse (6 mois à 1 an), bête de compagnie (1 à 2 ans), ragot (2 à 3 ans), puis tiers-an, quartanier et vieux solitaire. Une compagnie réunit des laies et leurs jeunes.",
"- Le mâle porte des défenses (canines inférieures) que les grès (canines supérieures) aiguisent sans cesse.",
"- Cerf : biche (femelle), faon (jeune), hère (jeune mâle de 6 mois à 1 an), daguet (2e année, bois simples). Une harde est un groupe de biches et de jeunes. Les bois tombés s’appellent les mues.",
"- Chevreuil : brocard (mâle), chevrette (femelle), faon puis chevrillard (jeune).",
"## Les ongulés de montagne",
"- Le chamois (isard dans les Pyrénées) : mâle et femelle portent des cornes noires recourbées en crochet, qui ne tombent pas. Rut en novembre-décembre.",
"- Le mouflon : le bélier porte de grosses cornes enroulées en spirale. Il a été introduit sur le continent ; il est chassable au plan de chasse.",
"- Le bouquetin des Alpes est protégé."
],[
{id:"faune-grand-27",q:"Le jeune cerf mâle, entre 6 mois et 1 an, s’appelle :",o:["Un daguet","Un hère","Un chevrillard"],a:1,e:"Hère de 6 mois à 1 an, puis daguet dans sa 2e année, avec des bois simples."},
{id:"faune-grand-28",q:"Les bois tombés que l’on ramasse en forêt s’appellent :",o:["Les mues","Les dagues","Les velours"],a:0,e:"Le cerf perd ses bois en fin d’hiver : ce sont les mues."},
{id:"faune-grand-29",q:"Un groupe de biches et de leurs jeunes forme :",o:["Une compagnie","Une harde","Une meute"],a:1,e:"Harde chez les cervidés (et les chamois) ; compagnie chez le sanglier."},
{id:"faune-grand-30",q:"Chez le chamois, les cornes :",o:["Ne poussent que chez le mâle","Sont portées par les deux sexes","Tombent chaque année en hiver"],a:1,e:"Mâle et femelle ont des cornes noires en crochet, permanentes."},
{id:"faune-grand-31",q:"Le rut du chamois a lieu :",o:["En juillet-août","En novembre-décembre","En mars-avril"],a:1,e:"Rut tardif, en novembre-décembre, en montagne."},
{id:"faune-grand-32",q:"Grosses cornes enroulées en spirale, ongulé introduit sur le continent :",o:["Le mouflon","Le chamois","Le daim"],a:0,e:"Le bélier mouflon porte des cornes enroulées. Le chamois a des cornes en crochet, le daim des bois palmés."},
{id:"faune-grand-33",q:"Chez le sanglier mâle, les grès sont :",o:["Les canines inférieures","Les canines supérieures","Les sabots arrière"],a:1,e:"Les grès (canines supérieures) aiguisent les défenses (canines inférieures)."},
{id:"faune-grand-34",q:"Une compagnie de sangliers réunit surtout :",o:["Des vieux mâles","Des laies et leurs jeunes","Un couple pendant le rut"],a:1,e:"Les laies vivent en compagnie avec les jeunes ; les vieux mâles vivent seuls."},
{id:"faune-grand-35",q:"Entre 2 et 3 ans, le jeune sanglier mâle est appelé :",o:["Un ragot","Un solitaire","Une bête rousse"],a:0,e:"Marcassin, bête rousse, bête de compagnie, ragot, puis tiers-an et quartanier."},
{id:"faune-grand-36",q:"Le jeune chevreuil s’appelle :",o:["Un chevrillard","Un hère","Un daguet"],a:0,e:"Faon à la naissance, puis chevrillard. Hère et daguet sont de jeunes cerfs."}
]);

add('faune','petit',[
"## Lièvre, lapin, perdrix : les mots",
"- Lièvre : le mâle est le bouquin, la femelle la hase, le jeune le levraut. Il se repose le jour dans un gîte, un simple creux au sol, et compte sur sa vitesse.",
"- Lapin de garenne : lapine, lapereau. Il vit en colonie dans un réseau de terriers, la garenne. Deux maladies virales l’ont décimé : la myxomatose (tête et yeux gonflés) et la maladie hémorragique virale (VHD).",
"- Les jeunes perdrix sont les perdreaux. La perdrix grise aime les grandes plaines céréalières ; la perdrix rouge, les milieux plus secs et embroussaillés du sud et de l’ouest.",
"## La caille des blés",
"Petit oiseau des champs, la caille est un migrateur : elle passe l’hiver en Afrique et revient au printemps. Elle se chasse comme oiseau de passage."
],[
{id:"faune-petit-14",q:"Le mâle du lièvre s’appelle :",o:["Le bouquin","Le brocard","Le bouc"],a:0,e:"Bouquin (mâle), hase (femelle), levraut (jeune)."},
{id:"faune-petit-15",q:"Le jour, le lièvre se repose :",o:["Dans un terrier qu’il a creusé","Dans un gîte, simple creux au sol","Dans un nid de branches et d’herbe"],a:1,e:"Le lièvre vit à découvert et compte sur sa vitesse. Le terrier, c’est le lapin."},
{id:"faune-petit-16",q:"Maladie virale du lapin qui fait gonfler la tête et les yeux :",o:["La myxomatose","La tularémie","La trichinellose"],a:0,e:"Myxomatose, puis VHD : deux maladies virales qui ont décimé le lapin."},
{id:"faune-petit-17",q:"La maladie hémorragique virale (VHD) touche :",o:["Le chevreuil","Le lapin","Le sanglier"],a:1,e:"La VHD est une maladie virale du lapin, souvent mortelle."},
{id:"faune-petit-18",q:"Les jeunes perdrix s’appellent :",o:["Des perdreaux","Des levrauts","Des pouillards"],a:0,e:"Perdreaux, regroupés avec leurs parents en compagnie."},
{id:"faune-petit-19",q:"La caille des blés est :",o:["Un gibier sédentaire de montagne","Un oiseau migrateur","Une espèce protégée"],a:1,e:"Elle hiverne en Afrique : c’est un oiseau de passage."},
{id:"faune-petit-20",q:"La perdrix grise vit surtout :",o:["Dans les plaines de céréales","Dans les forêts de résineux","Au bord des étangs et marais"],a:0,e:"Plaine céréalière pour la grise ; milieux secs et embroussaillés pour la rouge."},
{id:"faune-petit-21",q:"La garenne est :",o:["Le gîte où se cache le lièvre","Le réseau de terriers des lapins","Le nid au sol de la perdrix"],a:1,e:"Les lapins vivent en colonie dans la garenne."}
]);

add('faune','migr',[
"## Canards de surface et canards plongeurs",
"- Canards de surface : ils s’envolent d’un bond, directement depuis l’eau, et se nourrissent en basculant, l’arrière en l’air. Colvert, chipeau, siffleur (mâle à tête rousse et front crème, il siffle), pilet (long cou, queue fine et pointue), souchet (bec en spatule), sarcelles.",
"- Canards plongeurs (fuligules) : ils plongent entièrement et courent sur l’eau pour décoller. Fuligule milouin (mâle : tête rousse, poitrine noire, dos gris), fuligule morillon (noir et blanc, huppe tombante, œil jaune).",
"## Oies et autres oiseaux d’eau",
"- Oie cendrée : grande oie grise au bec orange, ancêtre de l’oie domestique. Bernache du Canada : cou noir et joue blanche, introduite d’Amérique du Nord (ESOD du groupe 1).",
"- Poule d’eau : plaque frontale et bec rouges. Foulque : plaque frontale blanche.",
"- Vanneau huppé : limicole noir et blanc à reflets verts, avec une longue huppe. Bécassine sourde : plus petite que la bécassine des marais, elle part sans crier, en vol court et droit.",
"## Pigeons, tourterelles et grives",
"- Pigeon colombin : gris, sans tache blanche, plus petit que le ramier ; il niche dans les arbres creux.",
"- Tourterelle turque : beige clair, demi-collier noir, très présente dans les villages. Tourterelle des bois : dos roux écaillé de noir, demi-collier rayé noir et blanc ; migratrice.",
"- Grives : la draine est la plus grande ; la mauvis a un sourcil crème et des flancs roux ; la litorne a la tête et le croupion gris ; la musicienne, la plus commune, a la poitrine tachetée.",
"## La règle européenne",
"La directive Oiseaux interdit de chasser les oiseaux pendant leur reproduction et pendant leur retour vers les lieux de nidification (migration de printemps). C’est pourquoi la chasse des migrateurs ferme au plus tard en hiver."
],[
{id:"faune-migr-21",q:"Un canard qui s’envole d’un bond, directement depuis l’eau, est :",o:["Un canard plongeur","Un canard de surface","Un harle"],a:1,e:"Les canards de surface décollent d’un bond ; les plongeurs courent sur l’eau."},
{id:"faune-migr-22",q:"Canard mâle au long cou, à la queue fine et pointue :",o:["Le canard pilet","Le canard souchet","Le canard chipeau"],a:0,e:"Le pilet est élancé, avec une queue en aiguille chez le mâle."},
{id:"faune-migr-23",q:"Canard mâle à tête rousse et front crème, qui siffle :",o:["Le fuligule milouin","Le canard siffleur","Le canard colvert"],a:1,e:"Le milouin a aussi la tête rousse, mais c’est un plongeur à poitrine noire, sans front crème."},
{id:"faune-migr-24",q:"Fuligule noir et blanc, à huppe tombante et œil jaune :",o:["Le fuligule milouin","Le fuligule morillon","La foulque macroule"],a:1,e:"Morillon : noir et blanc, huppe. Milouin : tête rousse, dos gris."},
{id:"faune-migr-25",q:"Grande oie grise au bec orange, ancêtre de l’oie domestique :",o:["L’oie cendrée","La bernache du Canada","Le cygne tuberculé"],a:0,e:"L’oie cendrée. La bernache du Canada a le cou noir et la joue blanche."},
{id:"faune-migr-26",q:"Grande oie au cou noir et à la joue blanche, introduite d’Amérique :",o:["L’oie cendrée","La bernache du Canada","L’oie rieuse"],a:1,e:"Espèce exotique envahissante, classée ESOD du groupe 1."},
{id:"faune-migr-27",q:"Oiseau d’eau à plaque frontale et bec rouges :",o:["La foulque macroule","La poule d’eau","Le grèbe huppé"],a:1,e:"Poule d’eau : plaque rouge. Foulque : plaque blanche."},
{id:"faune-migr-28",q:"Limicole noir et blanc à reflets verts, avec une longue huppe :",o:["Le vanneau huppé","Le pluvier doré","Le chevalier gambette"],a:0,e:"Le vanneau huppé, souvent en bandes dans les champs en hiver."},
{id:"faune-migr-29",q:"Plus petite que la bécassine des marais, elle part sans crier, en vol court :",o:["La bécasse des bois","La bécassine sourde","La caille des blés"],a:1,e:"La sourde est silencieuse et se repose vite, contrairement à la bécassine des marais."},
{id:"faune-migr-30",q:"Pigeon gris sans tache blanche, nichant dans les arbres creux :",o:["Le pigeon ramier","Le pigeon colombin","La tourterelle turque"],a:1,e:"Le colombin n’a ni tache blanche au cou ni barre blanche à l’aile, contrairement au ramier."},
{id:"faune-migr-31",q:"Tourterelle beige clair à demi-collier noir, très présente dans les villages :",o:["La tourterelle des bois","La tourterelle turque","Le pigeon biset"],a:1,e:"La tourterelle des bois a le dos roux écaillé de noir et un collier rayé."},
{id:"faune-migr-32",q:"La plus grande de nos grives :",o:["La grive musicienne","La grive mauvis","La grive draine"],a:2,e:"Draine, la plus grande ; mauvis, sourcil crème et flancs roux ; litorne, tête grise."},
{id:"faune-migr-33",q:"Grive au sourcil crème et aux flancs roux :",o:["La grive mauvis","La grive litorne","La grive draine"],a:0,e:"La mauvis, petite grive venue du nord pour l’hiver."},
{id:"faune-migr-34",q:"Pendant leur retour vers les lieux de nidification, au printemps, la chasse des oiseaux migrateurs est :",o:["Autorisée sans limite","Interdite par la directive Oiseaux","Autorisée seulement le week-end"],a:1,e:"Pas de chasse pendant la reproduction ni pendant la migration de printemps."}
]);

add('faune','predat',[
"## Autres prédateurs et espèces à reconnaître",
"- Belette : le plus petit carnivore, roux à ventre blanc, queue courte sans bout noir. Putois : masque blanc et brun foncé.",
"- Raton laveur : masque noir, queue annelée ; chien viverrin : masque sombre, sans queue annelée. Tous deux introduits, classés ESOD du groupe 1.",
"- Ragondin : gros rongeur aquatique introduit, queue ronde, incisives orange. Rat musqué : plus petit, queue aplatie sur les côtés. Castor : queue plate en palette, protégé.",
"- Toujours protégés : tous les rapaces (buse, épervier, faucon crécerelle, milan, busards), le héron cendré, la cigogne blanche, la grue cendrée, la genette, le castor, la loutre, l’ours, le loup et le lynx.",
"- Le blaireau est omnivore : vers de terre, insectes, fruits, racines, petits animaux."
],[
{id:"faune-predat-20",q:"Petit carnivore roux à ventre blanc, queue courte sans bout noir :",o:["La belette","La fouine","La martre"],a:0,e:"La belette est le plus petit de nos carnivores."},
{id:"faune-predat-21",q:"Masque noir et queue annelée, carnivore introduit d’Amérique :",o:["Le raton laveur","Le blaireau","Le chat forestier"],a:0,e:"Espèce exotique envahissante, ESOD du groupe 1."},
{id:"faune-predat-22",q:"Gros rongeur aquatique introduit, à queue ronde et incisives orange :",o:["Le castor d’Europe","Le ragondin","Le rat musqué"],a:1,e:"Ragondin : queue ronde. Castor : queue plate en palette (protégé). Rat musqué : plus petit, queue aplatie sur les côtés."},
{id:"faune-predat-23",q:"Le castor d’Europe est :",o:["Classé ESOD","Protégé","Chassable à l’affût"],a:1,e:"À ne pas confondre avec le ragondin : le castor a une queue plate en palette."},
{id:"faune-predat-24",q:"L’épervier, le milan et le faucon crécerelle sont :",o:["Chassables en hiver","Protégés, comme tous les rapaces","Classés ESOD partout"],a:1,e:"Tous les rapaces sont protégés en France."},
{id:"faune-predat-25",q:"La cigogne blanche et la grue cendrée sont :",o:["Protégées","Chassables au gibier d’eau","Classées ESOD"],a:0,e:"Grands échassiers protégés."},
{id:"faune-predat-26",q:"La genette, tachetée à longue queue annelée, est :",o:["Chassable","Protégée","Classée ESOD"],a:1,e:"Petit carnivore discret du sud-ouest, protégé."},
{id:"faune-predat-27",q:"Le régime alimentaire du blaireau est :",o:["Strictement carnivore : lapins, oiseaux","Omnivore, surtout des vers de terre","Herbivore : racines et jeunes pousses"],a:1,e:"Vers de terre, insectes, fruits, racines, petits animaux."},
{id:"faune-predat-28",q:"Le rat musqué se distingue du ragondin par :",o:["Sa taille plus petite et sa queue aplatie","Sa queue plate en palette","Ses incisives blanches et sa grande taille"],a:0,e:"Rat musqué : plus petit, queue aplatie sur les côtés. Tous deux sont classés ESOD du groupe 1."}
]);

add('faune','milieux',[
"## D’autres maladies à connaître",
"- Influenza aviaire (grippe aviaire) : elle touche les oiseaux sauvages et d’élevage ; un oiseau sauvage trouvé mort se signale.",
"- Gale sarcoptique : due à un acarien, elle fait perdre ses poils au renard.",
"- En manipulant ou en vidant du gibier, on porte des gants : plusieurs maladies (tularémie, leptospirose, échinococcose…) se transmettent à l’homme.",
"## Aménager le territoire",
"- Les cultures à gibier et les jachères offrent abri et nourriture au petit gibier.",
"- L’agrainage dissuasif consiste à nourrir les sangliers en forêt pour les éloigner des cultures, dans les conditions fixées par le SDGC.",
"- Les clôtures qui ferment les espaces naturels (engrillagement) bloquent les déplacements de la faune."
],[
{id:"faune-milieux-13",q:"L’influenza aviaire (grippe aviaire) touche surtout :",o:["Les sangliers et les porcs","Les oiseaux sauvages et d’élevage","Les cerfs et les chevreuils"],a:1,e:"Un oiseau sauvage trouvé mort se signale au réseau SAGIR."},
{id:"faune-milieux-14",q:"La gale sarcoptique, qui fait perdre ses poils au renard, est due à :",o:["Un virus du lapin","Un acarien","Une bactérie du sol"],a:1,e:"Un acarien parasite de la peau."},
{id:"faune-milieux-15",q:"Pourquoi porter des gants pour vider un gibier ?",o:["C’est une simple tradition de chasseur","Pour se protéger des maladies transmissibles","Pour ne pas laisser d’odeur sur la venaison"],a:1,e:"Tularémie, leptospirose, échinococcose… se transmettent à l’homme."},
{id:"faune-milieux-16",q:"L’agrainage dissuasif consiste à :",o:["Nourrir les sangliers en forêt, loin des cultures","Nourrir près des cultures pour attirer le gibier","Lâcher des sangliers d’élevage"],a:0,e:"Il éloigne les sangliers des cultures, dans les règles du SDGC."},
{id:"faune-milieux-17",q:"Les cultures à gibier et les jachères servent à :",o:["Attirer les sangliers près des villages","Offrir abri et nourriture au petit gibier","Remplacer les haies du bocage"],a:1,e:"Elles complètent les haies et le bocage."},
{id:"faune-milieux-18",q:"Les grandes clôtures qui ferment les espaces naturels :",o:["Favorisent la migration du gibier","Bloquent les déplacements de la faune","N’ont aucun effet sur les animaux"],a:1,e:"D’où la loi de 2023 contre l’engrillagement des espaces naturels."}
]);

/* ---------- La chasse ---------- */
add('chasse','modes',[
"## D’autres façons de chasser",
"- Au furet : on fait sortir les lapins du terrier avec un furet ; on les tire à la sortie ou on les prend au filet (bourses).",
"- Aux appelants : des canards vivants attachés attirent leurs congénères devant la hutte. Un appeau, lui, est un instrument qui imite un cri.",
"- La passée : à l’aube et au crépuscule, on attend le gibier d’eau ou les pigeons sur leurs trajets entre lieux de repos et de nourriture.",
"- En vénerie, le piqueux dirige la meute à cheval. La grande vénerie chasse le cerf, le chevreuil et le sanglier ; la petite vénerie, le lièvre, le renard et le lapin.",
"- La chasse à la glu est interdite en France."
],[
{id:"chasse-modes-14",q:"Chasser le lapin au furet, c’est :",o:["Faire sortir les lapins du terrier","Attendre les lapins à la passée","Pousser les lapins avec des chiens courants"],a:0,e:"Le furet entre dans le terrier ; les lapins sortent par les gueules."},
{id:"chasse-modes-15",q:"Des canards vivants attachés pour attirer leurs congénères :",o:["Les appeaux","Les appelants","Les leurres"],a:1,e:"Appelants : oiseaux vivants. Appeau : instrument qui imite un cri. Leurre : forme factice."},
{id:"chasse-modes-16",q:"Un appeau est :",o:["Un canard vivant attaché devant la hutte","Un instrument qui imite un cri d’animal","Un piège à ressort pour petits oiseaux"],a:1,e:"On souffle dedans pour imiter le cri du gibier."},
{id:"chasse-modes-17",q:"En vénerie, celui qui dirige la meute à cheval est :",o:["Le traqueur","Le piqueux","Le chef de ligne"],a:1,e:"Le piqueux mène et encourage les chiens."},
{id:"chasse-modes-18",q:"La grande vénerie chasse :",o:["Cerf, chevreuil, sanglier","Lièvre, renard, lapin","Renard et blaireau sous terre"],a:0,e:"Petite vénerie : lièvre, renard, lapin. Vénerie sous terre : renard, blaireau."},
{id:"chasse-modes-19",q:"La chasse à la passée se pratique :",o:["En pleine nuit, sur tout le territoire","À l’aube et au crépuscule, sur les trajets","À midi, sur les lieux de nourriture"],a:1,e:"Gibier d’eau et pigeons passent entre lieux de repos et de nourriture."},
{id:"chasse-modes-20",q:"La chasse à la glu est :",o:["Autorisée pour les grives","Interdite en France","Autorisée seulement dans le sud"],a:1,e:"Elle n’est plus autorisée nulle part en France."}
]);

add('chasse','chiens',[
"## Reconnaître les races",
"- Chiens d’arrêt continentaux : braque allemand, braque français, épagneul breton, griffon korthals, drahthaar. Chiens d’arrêt britanniques : pointer, setter anglais, irlandais et gordon.",
"- Chiens courants : beagle, griffon nivernais, griffon vendéen, bleu de Gascogne, porcelaine.",
"- Rapporteurs (retrievers) : labrador, golden retriever. Leveurs : cocker, springer. Terriers : teckel, fox-terrier, jagdterrier. Chiens de sang : rouge de Hanovre, rouge de Bavière.",
"## Les mots du chien",
"- La quête : la façon dont le chien d’arrêt parcourt le terrain pour chercher le gibier.",
"- Le patronnage (ou patron) : un chien qui s’arrête en voyant un autre chien à l’arrêt.",
"- La menée : le chien courant poursuit l’animal en donnant de la voix.",
"- Le change : les chiens quittent l’animal poursuivi pour un autre."
],[
{id:"chasse-chiens-13",q:"Le pointer et le setter irlandais sont des chiens :",o:["D’arrêt britanniques","Courants de meute","De terrier"],a:0,e:"Pointer et setters (anglais, irlandais, gordon) : chiens d’arrêt britanniques."},
{id:"chasse-chiens-14",q:"Le braque allemand est :",o:["Un retriever, pour le rapport","Un chien d’arrêt continental","Un chien de sang de montagne"],a:1,e:"Comme le braque français, l’épagneul breton, le korthals ou le drahthaar."},
{id:"chasse-chiens-15",q:"Le griffon nivernais et le bleu de Gascogne sont des chiens :",o:["Courants","D’arrêt","De terrier"],a:0,e:"Ils poursuivent le gibier en donnant de la voix."},
{id:"chasse-chiens-16",q:"Le golden retriever est spécialisé dans :",o:["La recherche au sang","Le rapport du gibier tombé","Le travail au terrier"],a:1,e:"Comme le labrador, c’est un rapporteur."},
{id:"chasse-chiens-17",q:"Un chien d’arrêt qui s’arrête en voyant un autre chien à l’arrêt :",o:["Il patronne","Il récrie","Il rapporte"],a:0,e:"Le patronnage évite de faire partir le gibier devant le premier chien."},
{id:"chasse-chiens-18",q:"La menée, c’est :",o:["L’arrêt du chien devant le gibier","La poursuite du chien courant qui aboie","Le rapport du gibier tombé au maître"],a:1,e:"Le chien courant mène sur la voie en aboyant."},
{id:"chasse-chiens-19",q:"Le change, en chasse aux chiens courants :",o:["Les chiens passent sur un autre animal","Le chien rapporte le gibier au maître","Le chasseur quitte son poste pour un autre"],a:0,e:"Les chiens quittent l’animal chassé pour un autre, souvent plus frais."},
{id:"chasse-chiens-20",q:"La quête d’un chien d’arrêt, c’est :",o:["Le gibier qu’il rapporte à son maître","Sa façon de chercher le gibier","Son cri quand il trouve la voie"],a:1,e:"Une bonne quête couvre le terrain avec méthode, nez au vent."}
]);

add('chasse','vocab',[
"## Encore des mots de la chasse",
"- Les fientes : les excréments des oiseaux. Les épreintes : ceux de la loutre.",
"- La reposée : l’endroit où un cervidé se couche pour se reposer.",
"- Le pied : l’empreinte d’un animal.",
"- Le carnier (ou gibecière) : le sac où le chasseur range son gibier.",
"- En vénerie : les abois (l’animal acculé fait face aux chiens), l’hallali (sonnerie qui annonce que l’animal est pris), la curée (la part donnée aux chiens)."
],[
{id:"chasse-vocab-13",q:"Les fientes sont les excréments :",o:["Des oiseaux","Du cerf","Du sanglier"],a:0,e:"Fumées (cerf), laissées (sanglier), fientes (oiseaux)."},
{id:"chasse-vocab-14",q:"La reposée est :",o:["L’endroit où un cervidé se couche","La pause de midi des chasseurs","Le lieu où l’on dépose le gibier"],a:0,e:"On la reconnaît à l’herbe ou aux feuilles couchées."},
{id:"chasse-vocab-15",q:"En vénerie, le « pied » d’un animal, c’est :",o:["Sa patte coupée, donnée en trophée","Son empreinte","Sa queue"],a:1,e:"Lire le pied permet de savoir quel animal est passé."},
{id:"chasse-vocab-16",q:"Le carnier (ou gibecière) est :",o:["Le carnet de battue","Le sac où l’on range le gibier","La ceinture à cartouches"],a:1,e:"La cartouchière porte les cartouches ; le carnier, le gibier."},
{id:"chasse-vocab-17",q:"L’animal est « aux abois » quand :",o:["Il fait face aux chiens, acculé","Il brame pendant le rut","Il rentre au bois le matin"],a:0,e:"Épuisé, il s’arrête et tient tête à la meute."},
{id:"chasse-vocab-18",q:"La curée, en vénerie :",o:["La part de l’animal donnée aux chiens","La sonnerie de trompe du départ","Le premier coup de fusil de la journée"],a:0,e:"Récompense de la meute après la prise."},
{id:"chasse-vocab-19",q:"L’hallali est :",o:["La sonnerie qui annonce que l’animal est pris","L’appel au rassemblement du matin","Le cri du cerf pendant le rut"],a:0,e:"On sonne l’hallali à la fin de la chasse."},
{id:"chasse-vocab-20",q:"Les épreintes sont les excréments :",o:["De la loutre","Du lièvre","De la bécasse"],a:0,e:"La loutre marque son territoire avec ses épreintes, au bord de l’eau."}
]);

add('chasse','apres',[
"## La recherche au sang",
"- Avant de suivre un animal blessé, on attend : couché, il s’affaiblit ; relancé, il peut parcourir des kilomètres.",
"- Sur l’anschuss, un sang clair et mousseux indique un tir aux poumons.",
"- Les conducteurs de chiens de sang, souvent bénévoles, se regroupent notamment dans l’UNUCR.",
"## Respect et règles",
"- Par tradition, on place un brin de végétation dans la gueule du grand gibier tué : le dernier repas.",
"- Un oiseau bagué tué : on transmet le numéro de la bague, la date et le lieu au centre indiqué sur la bague.",
"- Avant d’être cédé à un commerce ou un restaurant, un grand gibier passe par l’examen initial d’une personne formée à l’hygiène de la venaison."
],[
{id:"chasse-apres-12",q:"Pourquoi attendre avant de suivre un animal blessé ?",o:["Pour laisser le sang sécher sur la piste","Pour qu’il se couche et s’affaiblisse","Parce que la loi impose deux heures"],a:1,e:"Relancé trop tôt, il peut fuir très loin et ne pas être retrouvé."},
{id:"chasse-apres-13",q:"Sur l’anschuss, du sang clair et mousseux indique :",o:["Un tir aux poumons","Un tir dans une patte","Un tir manqué"],a:0,e:"L’air mélangé au sang le rend mousseux."},
{id:"chasse-apres-14",q:"L’association nationale des conducteurs de chiens de sang :",o:["L’UNUCR","La SAGIR","La FNC"],a:0,e:"Union nationale pour l’utilisation du chien de rouge."},
{id:"chasse-apres-15",q:"Le « dernier repas » placé dans la gueule d’un grand gibier tué :",o:["Un morceau de pain, pour le chien","Un brin de végétation, par respect","Une douille vide, pour le tireur"],a:1,e:"Une tradition de respect envers l’animal."},
{id:"chasse-apres-16",q:"Vous tuez un oiseau bagué. Vous :",o:["Vous transmettez numéro, date et lieu","Vous jetez la bague avec les plumes","Vous gardez la bague en souvenir"],a:0,e:"La bague sert à étudier les migrations : chaque reprise compte."},
{id:"chasse-apres-17",q:"Avant d’être cédé à un restaurant, un grand gibier doit :",o:["Être examiné par une personne formée","Être congelé pendant trois semaines","Être vidé par un vétérinaire agréé"],a:0,e:"Examen initial par une personne formée à l’hygiène de la venaison."}
]);
/* ---------- Lois & règlements ---------- */
add('lois','permis',[
"## L’examen",
"L’examen se passe en une seule séance devant un inspecteur de l’OFB : quatre ateliers pratiques (21 points) et dix questions à choix multiples (10 points), sur la faune et ses habitats, la chasse, la réglementation, les armes et la sécurité. Pour être reçu, il faut au moins 25 points sur 31, aucune faute éliminatoire aux ateliers, et une bonne réponse à la question éliminatoire, qui porte sur la sécurité.",
"- Atelier 1 : parcours de chasse simulé, franchissement d’obstacle et décision de tirer ou non (tir à blanc).",
"- Atelier 2 : rangement de l’arme dans un véhicule.",
"- Atelier 3 : tir réel sur plateaux, au fusil. Jamais sur un plateau rouge ni vers la silhouette humaine.",
"- Atelier 4 : tir à la carabine sur une cible de sanglier courant, après un exercice de chargement et de déchargement.",
"## Sans validation, pas de chasse",
"Un permis non validé pour la saison ne permet pas de chasser : chasser ainsi, c’est chasser sans permis valable."
],[
{id:"lois-permis-15",q:"L’épreuve théorique de l’examen comporte :",o:["10 questions à choix multiples","20 questions ouvertes","31 questions à choix multiples"],a:0,e:"10 questions sur 1 point, dont une éliminatoire sur la sécurité."},
{id:"lois-permis-16",q:"Pour être reçu à l’examen, il faut au moins :",o:["21 points sur 31","25 points sur 31, sans faute éliminatoire","16 points sur 21, sans faute éliminatoire"],a:1,e:"25/31, aucune faute éliminatoire, et la question de sécurité juste."},
{id:"lois-permis-17",q:"La question éliminatoire de l’examen porte sur :",o:["La reconnaissance des espèces","La sécurité à la chasse","Les dates d’ouverture"],a:1,e:"Une mauvaise réponse à cette question suffit à échouer."},
{id:"lois-permis-18",q:"À l’atelier 4 de l’examen, on tire :",o:["Sur des plateaux, au fusil","Sur un sanglier courant, à la carabine","Sur une cible fixe, à 200 m"],a:1,e:"Après un exercice de chargement et de déchargement de la carabine."},
{id:"lois-permis-19",q:"L’atelier 2 de l’examen porte sur :",o:["Le rangement de l’arme dans un véhicule","Le franchissement d’une clôture, arme en main","Le tir à balle sur un lapin courant"],a:0,e:"Arme déchargée, sous étui ou démontée, munitions à part.",x:1},
{id:"lois-permis-20",q:"Vous avez votre permis mais pas la validation de la saison. Vous chassez :",o:["Normalement : l’examen suffit","Sans permis valable : c’est une infraction","Seulement le gibier d’eau, en attendant"],a:1,e:"Sans validation de la saison en cours, le permis ne permet pas de chasser."}
]);

add('lois','droit',[
"## Qui est membre de l’ACCA ?",
"Sont notamment membres de droit les propriétaires qui ont apporté leurs terrains au territoire de l’ACCA et les chasseurs qui habitent la commune.",
"## Qui crée une réserve ?",
"Les réserves de chasse et de faune sauvage sont instituées par le préfet, à la demande du détenteur du droit de chasse."
],[
{id:"lois-droit-12",q:"Un propriétaire qui a apporté ses terrains à l’ACCA en est :",o:["Exclu, ses terres étant prises","Membre de droit","Membre seulement s’il paie double"],a:1,e:"Les propriétaires apporteurs et les chasseurs domiciliés dans la commune sont membres de droit."},
{id:"lois-droit-13",q:"Une réserve de chasse et de faune sauvage est instituée par :",o:["Le maire de la commune","Le préfet","Le président de la fédération"],a:1,e:"Par arrêté du préfet, à la demande du détenteur du droit de chasse."},
{id:"lois-droit-14",q:"Un chasseur qui habite la commune où existe une ACCA :",o:["Est membre de droit de l’ACCA","Ne peut pas y adhérer","Doit être parrainé par le maire"],a:0,e:"Les chasseurs domiciliés dans la commune font partie des membres de droit."}
]);

add('lois','temps',[
"## Bon à savoir",
"- Les oiseaux de passage (grives, bécasse, pigeons…) et le gibier d’eau ont leurs dates fixées par le ministre ; le reste, par le préfet.",
"- Le jour légal se calcule à l’heure du chef-lieu du département, pas de la commune où l’on chasse."
],[
{id:"lois-temps-12",q:"Le jour légal de chasse se calcule à l’heure :",o:["De la commune où l’on chasse","Du chef-lieu du département","De Paris, pour toute la France"],a:1,e:"Lever et coucher du soleil au chef-lieu du département."},
{id:"lois-temps-13",q:"Les dates de chasse de la bécasse, oiseau de passage, sont fixées par :",o:["Le ministre chargé de la chasse","Le préfet du département","La fédération départementale"],a:0,e:"Oiseaux de passage et gibier d’eau : arrêté ministériel."},
{id:"lois-temps-14",q:"Des jours sans chasse pour certaines espèces peuvent être prévus par :",o:["Le maire de la commune","Le SDGC et l’arrêté préfectoral","Le président de l’ACCA seul"],a:1,e:"Le schéma départemental et l’arrêté du préfet peuvent les fixer."}
]);

add('lois','gestion',[
"## ChassAdapt",
"ChassAdapt est l’application de la Fédération nationale des chasseurs qui sert à déclarer en temps réel certains prélèvements (bécasse, espèces en gestion adaptative…)."
],[
{id:"lois-gestion-15",q:"ChassAdapt est :",o:["Le permis de chasser numérique","L’appli de déclaration des prises","La carte des réserves de chasse"],a:1,e:"Application de la Fédération nationale des chasseurs."},
{id:"lois-gestion-16",q:"Un chevreuil tiré au plan de chasse peut être transporté :",o:["Sans bracelet jusqu’à la maison","Une fois le bracelet fixé sur place","Sans bracelet, s’il est vidé"],a:1,e:"Le bracelet se pose sur les lieux mêmes de la capture, avant tout transport."}
]);

add('lois','police',[
"## Encore des règles",
"- Les ESOD du groupe 3 (lapin, pigeon ramier, sanglier) sont classés chaque année par le préfet. La bernache du Canada fait partie du groupe 1.",
"- Le lieutenant de louveterie mène, sur ordre du préfet, les battues administratives.",
"- Les agents de l’OFB sont des inspecteurs de l’environnement. Les gardes-chasse particuliers sont agréés par le préfet et assermentés.",
"- Moyens interdits : utiliser un véhicule à moteur pour rabattre ou poursuivre le gibier, un enregistrement sonore (magnétophone, appareil électronique) pour attirer le gibier, une source lumineuse pour le repérer la nuit."
],[
{id:"lois-police-14",q:"Les ESOD du groupe 3 (lapin, ramier, sanglier) sont classés :",o:["Par le préfet, chaque année","Par le ministre, pour trois ans","Par le maire, à la demande"],a:0,e:"Groupe 1 : exotiques envahissantes. Groupe 2 : ministre, pour 3 ans. Groupe 3 : préfet, chaque année."},
{id:"lois-police-15",q:"La bernache du Canada fait partie :",o:["Des espèces protégées","Des ESOD du groupe 1","Des ESOD du groupe 3"],a:1,e:"Espèce exotique envahissante, comme le ragondin ou le raton laveur."},
{id:"lois-police-16",q:"Le lieutenant de louveterie peut mener :",o:["Des battues administratives, sur ordre du préfet","Des contrôles d’alcoolémie sur la route","Les examens du permis de chasser"],a:0,e:"Bénévole nommé par le préfet, il conseille et mène les destructions administratives."},
{id:"lois-police-17",q:"Les agents de l’OFB chargés de la police de la chasse sont :",o:["Des inspecteurs de l’environnement","Des gardes municipaux","Des salariés de la fédération"],a:0,e:"Ils contrôlent permis, validation, assurance et respect des règles."},
{id:"lois-police-18",q:"Utiliser un enregistrement de cris pour attirer le gibier :",o:["Est autorisé pour les migrateurs","Est interdit","Est autorisé avec un appeau électronique"],a:1,e:"Magnétophones et appareils électroniques sont des moyens interdits."},
{id:"lois-police-19",q:"Rabattre le gibier avec une voiture ou un quad :",o:["Est autorisé en plaine","Est interdit","Est autorisé pour le sanglier"],a:1,e:"Le véhicule à moteur est interdit en action de chasse."}
]);

/* ---------- Armes & munitions ---------- */
add('armes','types',[
"## Quelques pièces de plus",
"- La bascule : la pièce où s’articulent les canons d’un fusil cassant.",
"- L’extracteur soulève l’étui à l’ouverture ; l’éjecteur le projette hors de la chambre.",
"- Une sûreté automatique se remet d’elle-même quand on ouvre l’arme.",
"- Le guidon : le petit repère de visée au bout du canon."
],[
{id:"armes-types-13",q:"Sur un fusil, l’éjecteur :",o:["Relève l’étui sans l’expulser","Projette l’étui vide à l’ouverture","Arme le percuteur"],a:1,e:"L’extracteur soulève l’étui ; l’éjecteur l’expulse."},
{id:"armes-types-14",q:"Une sûreté automatique :",o:["Se remet seule quand on ouvre l’arme","Bloque le tir tant qu’on ne la change pas","Empêche de charger l’arme fermée"],a:0,e:"Elle se réenclenche à chaque ouverture : il faut l’ôter avant de tirer, et ne jamais s’y fier.",x:1},
{id:"armes-types-15",q:"La bascule d’un fusil est :",o:["La pièce où s’articulent les canons","Le repère de visée au bout du canon","La partie de la crosse contre l’épaule"],a:0,e:"Sur un fusil cassant, les canons pivotent sur la bascule."},
{id:"armes-types-16",q:"Le guidon est :",o:["La poignée de la crosse","Le repère de visée au bout du canon","Le levier d’ouverture du fusil"],a:1,e:"On aligne l’œil, la bande et le guidon."}
]);

add('armes','calibres',[
"## Lire une boîte de cartouches",
"- Les calibres de carabine s’écrivent en millimètres (7x64, 9,3x62) ou en pouces (.30-06, .308) : ce ne sont jamais des calibres de fusil.",
"- Une cartouche « magnum » est plus chargée, et souvent plus longue : on vérifie toujours la longueur de chambre de l’arme.",
"- Le sertissage ferme l’avant de l’étui et garde les plombs en place."
],[
{id:"armes-calibres-15",q:"Les calibres .30-06, .308 et 7x64 sont des calibres :",o:["De fusil à canon lisse","De carabine à canon rayé","D’arme de poing"],a:1,e:"Les fusils ont des calibres 12, 16, 20…"},
{id:"armes-calibres-16",q:"Avant de tirer une cartouche « magnum », on vérifie :",o:["La longueur de la chambre de l’arme","La couleur de l’étui de la cartouche","Le numéro du choke monté sur l’arme"],a:0,e:"Plus chargée et souvent plus longue : jamais dans une chambre trop courte.",x:1},
{id:"armes-calibres-17",q:"Du culot vers l’avant, une cartouche à plombs contient :",o:["Poudre, amorce, plombs, bourre","Amorce, poudre, bourre, plombs","Bourre, poudre, amorce, plombs"],a:1,e:"L’amorce est dans le culot, puis poudre, bourre, plombs et sertissage."},
{id:"armes-calibres-18",q:"Le sertissage d’une cartouche :",o:["Allume la poudre","Ferme l’avant de l’étui","Sépare la poudre des plombs"],a:1,e:"Il maintient la charge de plombs dans l’étui."}
]);

add('armes','balist',[
"## Chokes et acier",
"- Le cylindre n’a aucun étranglement : c’est la gerbe la plus ouverte.",
"- L’acier est plus dur que le plomb : il peut abîmer un canon ou un choke non prévus pour lui. On utilise un fusil éprouvé pour l’acier.",
"- Une carabine réglée à 100 m tire un peu au-dessus du point visé à mi-distance, car la balle monte au-dessus de la ligne de visée avant de redescendre."
],[
{id:"armes-balist-11",q:"Sur un canon marqué de quatre étoiles (****), le choke est :",o:["Un quart de choke, assez ouvert","Un full choke, très serré","Un demi-choke"],a:0,e:"Une étoile : full. Quatre étoiles : quart de choke."},
{id:"armes-balist-12",q:"Le cylindre, c’est :",o:["Le choke le plus serré","Un canon sans étranglement","Un canon rayé"],a:1,e:"Sans étranglement, la gerbe est la plus ouverte."},
{id:"armes-balist-13",q:"Pourquoi faut-il un fusil éprouvé pour tirer de l’acier ?",o:["L’acier, plus dur, peut abîmer canon et choke","L’acier rouille vite et bouche le canon","L’acier, plus lourd, use la bascule"],a:0,e:"L’acier ne se déforme pas comme le plomb."},
{id:"armes-balist-14",q:"Carabine réglée à 100 m : à 50 m, la balle frappe :",o:["Un peu au-dessus du point visé","Nettement en dessous","Exactement au point visé"],a:0,e:"La trajectoire monte au-dessus de la ligne de visée, puis redescend vers 100 m."}
]);

add('armes','detention',[
"## Transporter et voyager",
"- Hors de chez soi, on ne transporte une arme que pour un motif légitime : aller chasser, au stand de tir, chez l’armurier.",
"- Les armes de catégorie B sont soumises à autorisation préfectorale.",
"- Quand on achète chez un armurier, c’est lui qui enregistre la vente dans le SIA.",
"- Pour voyager avec ses armes dans un autre pays de l’Union européenne, on demande la carte européenne d’arme à feu."
],[
{id:"armes-detention-10",q:"Transporter son fusil hors de chez soi est permis :",o:["Avec un motif légitime : chasse, stand, armurier","Partout et à tout moment, s’il est déchargé","Seulement accompagné d’un garde-chasse"],a:0,e:"Et toujours déchargé, sous étui ou démonté."},
{id:"armes-detention-11",q:"Les armes de catégorie B sont :",o:["En vente libre chez l’armurier","Soumises à autorisation préfectorale","Interdites à tous les particuliers"],a:1,e:"A : interdites. B : autorisation. C : déclaration (armes de chasse). D : libres ou enregistrées."},
{id:"armes-detention-12",q:"Vous achetez un fusil chez un armurier. Qui l’enregistre ?",o:["Vous, à la mairie","L’armurier, dans le SIA","La fédération des chasseurs"],a:1,e:"L’armurier déclare la vente ; l’arme apparaît dans votre râtelier numérique."},
{id:"armes-detention-13",q:"Pour chasser avec votre arme dans un autre pays de l’UE, il faut :",o:["La carte européenne d’arme à feu","Un simple passeport","Rien de plus que le permis"],a:0,e:"Elle se demande en préfecture, en plus des règles du pays visité."}
]);

/* ---------- Sécurité ---------- */
add('secu','tir',[
"## Voir clair",
"Au crépuscule, par brouillard ou à contre-jour, on distingue mal : dans le doute, on ne tire pas.",
"Un canard posé sur l’eau : les plombs ricochent sur la surface. On ne tire que si l’arrière-plan est sûr."
],[
{id:"secu-tir-13",q:"Au crépuscule, vous distinguez mal un animal. Vous :",o:["Tirez s’il paraît assez gros","Ne tirez pas","Tirez à plomb pour limiter le risque"],a:1,e:"Pas d’identification certaine, pas de tir.",x:1},
{id:"secu-tir-14",q:"Tirer un canard posé sur l’eau :",o:["Est sans risque : les plombs coulent","Fait ricocher les plombs sur l’eau","Est conseillé pour ne pas le blesser"],a:1,e:"L’eau fait ricocher les plombs, parfois très loin.",x:1},
{id:"secu-tir-15",q:"Avant de tirer, vous devez savoir où se trouvent :",o:["Vos voisins, les chiens et les traqueurs","Seulement le gibier que vous visez","Seulement les routes et les maisons"],a:0,e:"Connaître à tout moment la position des autres.",x:1}
]);

add('secu','battue',[
"## Ce qui est autorisé",
"On ne tire que les animaux annoncés au rond : si seul le sanglier est autorisé, on laisse passer le chevreuil, même parfaitement identifié.",
"Les piquets ou rubans posés près du poste matérialisent les angles de tir interdits."
],[
{id:"secu-battue-13",q:"Seul le sanglier est autorisé. Un chevreuil passe devant vous :",o:["Vous le tirez, il est identifié","Vous ne tirez pas","Vous tirez s’il n’y a personne"],a:1,e:"On ne tire que ce qui a été annoncé au rond.",x:1},
{id:"secu-battue-14",q:"Les piquets ou rubans posés près de votre poste servent à :",o:["Matérialiser les angles de tir interdits","Délimiter votre zone pour vous asseoir","Marquer l’endroit où l’animal est tombé"],a:0,e:"Ils rappellent visuellement les secteurs où l’on ne tire jamais.",x:1}
]);

add('secu','secours',[
"## Guider les secours",
"Une fois l’alerte donnée, on envoie quelqu’un au point de rendez-vous pour guider les secours jusqu’à la victime. Si la victime ne respire pas : massage cardiaque, et défibrillateur s’il y en a un."
],[
{id:"secu-secours-09",q:"Une fois l’alerte donnée, il est utile de :",o:["Envoyer quelqu’un guider les secours","Reprendre la chasse en attendant","Transporter la victime en voiture"],a:0,e:"On ne déplace pas la victime sans raison ; on guide les secours jusqu’à elle.",x:1},
{id:"secu-secours-10",q:"La victime ne respire plus. Vous :",o:["La mettez en position latérale","Commencez le massage cardiaque","Lui donnez à boire"],a:1,e:"Massage cardiaque, et défibrillateur s’il y en a un. La PLS, c’est pour une victime inconsciente qui respire.",x:1}
]);
})();
