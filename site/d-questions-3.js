/* Version 3.0 (décembre 2026) : une leçon sur les pièges, des questions sur les points faibles (chiens, empreintes, petit gibier, armes),
   dont des questions à l’envers et des pièges classiques, et des explications plus complètes.
   Identifiants PERMANENTS (suite de la numérotation de chaque leçon) : ne jamais renuméroter ni réattribuer.
   Règles vérifiées en décembre 2026 : arrêté du 29 janvier 2007 modifié (piégeage), arrêté du 1er août 1986 modifié (armes et munitions),
   articles L. 420-3, R. 424-4, R. 424-5 et R. 427-6 du code de l’environnement, arrêté du 10 août 2026 (ESOD, groupe 2). */
(function(){
const D=window.DATA||[],sub=(t,s)=>{const x=D.find(y=>y.id===t);return x&&x.subs.find(y=>y.id===s)};
/* [texte, bonne réponse, autres réponses, explication] ; l’ordre est mélangé à l’affichage */
const add=(tid,sid,n0,L,Q)=>{const s=sub(tid,sid);if(!s)return;if(L.length){const i=s.L.findIndex(l=>l.startsWith('!'));s.L.splice(i<0?s.L.length:i,0,...L)}
  Q.forEach(([q,ok,ko,e,x],i)=>s.Q.push(Object.assign({id:`${tid}-${PRE[tid+'.'+sid]||sid}-${String(n0+i).padStart(2,'0')}`,q,e},ord([ok,...ko]),x||{})))};
/* réponses qui sont des nombres (1, 2, 3, 4 ; 50 m, 100 m…) : toujours rangées du plus petit au plus grand */
function ord(o){const num=o.every(t=>/^\d+( (m|ans))?$/.test(t));if(!num)return {o,a:0};const r=o.slice().sort((a,b)=>parseInt(a)-parseInt(b));return {o:r,a:r.indexOf(o[0]),fix:1}}
const PRE={};D.forEach(t=>t.subs.forEach(s=>{const q=s.Q[0];if(q)PRE[t.id+'.'+s.id]=q.id.slice(t.id.length+1).replace(/-\d+$/,'')}));

/* ---------- Lois : les pièges ---------- */
const lois=D.find(t=>t.id==='lois');
if(lois&&!lois.subs.find(s=>s.id==='pieges'))lois.subs.push({id:'pieges',n:'Les pièges',L:[
"## Qui peut piéger",
"- Il faut en règle générale être agréé par le préfet, après une formation d’au moins 16 heures. L’agrément est possible à partir de 16 ans et vaut dans toute la France.",
"- Chaque piège porte le numéro du piégeur.",
"- Avant de poser ses pièges, on les déclare en mairie. La déclaration est valable 3 ans.",
"## Les 4 catégories",
"Elles portent des numéros. Les armes, elles, sont classées par lettres (A, B, C).",
"- Catégorie 1 : elle enferme. Boîtes à fauves et cages : l’animal entre, la porte se ferme, il reste vivant.",
"- Catégorie 2 : elle tue. C’est le cas du piège en X et du piège à œuf.",
"- Catégorie 3 : le collet à arrêtoir. L’arrêtoir empêche le nœud de se serrer trop. Il est réservé au renard.",
"- Catégorie 4 : le lacet. Un câble déclenché par une palette retient l’animal par une patte, sans le tuer.",
"## Les visites",
"- Tous les pièges se visitent chaque matin, au plus tard à midi.",
"- Pour les catégories 3 et 4, c’est dans les 2 heures après le lever du soleil : l’animal y est retenu vivant.",
"- Un animal que l’on ne visait pas est relâché sur-le-champ.",
"## Les distances, pour les pièges qui tuent",
"- Jamais à moins de 200 m des habitations des autres, ni à moins de 50 m des routes et chemins ouverts au public.",
"- Jamais dans une coulée, et la zone est signalée sur les chemins d’accès.",
"## Ce qui est interdit",
"- Le collet sans arrêtoir, le piège à mâchoires et tout piège qui tue par noyade.",
"! 1 enferme, 2 tue, 3 collet, 4 lacet. Les 3 et 4 se visitent dans les 2 heures après le lever du soleil."],Q:[]});
PRE['lois.pieges']='pieges';
add('lois','pieges',1,[],[
["Un piège de catégorie 1 :","Enferme l’animal vivant",["Tue l’animal dès qu’il se déclenche","Attrape l’animal par une patte","Serre le cou de l’animal, avec un arrêtoir"],"La catégorie 1 regroupe les boîtes à fauves et les cages : l’animal entre, la porte se ferme, il reste vivant et sans blessure."],
["Le piège en X est un piège de catégorie :","2",["1","3","4"],"Le piège en X tue l’animal. Tous les pièges qui tuent sont en catégorie 2."],
["Le collet à arrêtoir est un piège de catégorie :","3",["1","2","4"],"Le collet à arrêtoir est seul dans la catégorie 3. Repère : 1 enferme, 2 tue, 3 collet, 4 lacet."],
["Le piège à lacet, déclenché par une palette, est un piège de catégorie :","4",["1","2","3"],"Le lacet retient l’animal par une patte sans le tuer : catégorie 4. Le collet, lui, est en catégorie 3."],
["Quelle catégorie regroupe les pièges qui tuent l’animal ?","La catégorie 2",["La catégorie 1","La catégorie 3","La catégorie 4"],"Seule la catégorie 2 tue. Les catégories 1, 3 et 4 gardent l’animal vivant."],
["À quoi sert l’arrêtoir d’un collet ?","À empêcher le nœud de trop se serrer",["À attacher le collet à un arbre ou à un piquet","À prévenir le piégeur de la capture","À attirer le renard avec un appât"],"Avec l’arrêtoir, le collet retient l’animal sans l’étrangler. Un collet sans arrêtoir est interdit."],
["Quel animal peut-on prendre au collet à arrêtoir ?","Le renard",["Le blaireau","Le sanglier","Le lièvre"],"Seuls les collets homologués pour le renard sont autorisés."],
["Les pièges des catégories 3 et 4 doivent être visités :","Dans les 2 heures après le lever du soleil",["Chaque matin, au plus tard à midi","Un jour sur deux, avant la nuit","Chaque soir, au coucher du soleil"],"Collets et lacets retiennent l’animal vivant. On passe donc plus tôt que pour les autres pièges."],
["Une boîte à fauves (catégorie 1) doit être visitée :","Chaque matin, au plus tard à midi",["Dans les 2 heures après le lever du soleil","Une fois par semaine","Seulement les jours de chasse"],"C’est la règle générale. L’horaire plus strict, 2 heures après le lever du soleil, vaut pour les catégories 3 et 4."],
["Pourquoi visite-t-on les collets et les lacets si tôt le matin ?","L’animal y est retenu vivant",["Ils se détendent avec la rosée","Ils sont interdits de jour","Le renard ne sort qu’à midi"],"Il est attaché, sans abri. La visite rapide limite sa souffrance et permet de relâcher un animal non visé."],
["À quelle distance minimale des habitations des autres peut-on tendre un piège qui tue (catégorie 2) ?","200 m",["50 m","100 m","500 m"],"200 m des habitations des tiers et 50 m des routes et chemins ouverts au public."],
["Et par rapport aux routes et chemins ouverts au public, un piège de catégorie 2 se place à au moins :","50 m",["10 m","200 m","300 m"],"50 m pour les routes et chemins, 200 m pour les habitations."],
["Où est-il interdit de tendre un piège de catégorie 2 ?","Dans une coulée",["Dans un bois","Dans un jardinet fermé","Au bord d’un étang"],"Dans une coulée, n’importe quel animal de passage pourrait être tué."],
["Une chouette est prise dans votre cage-piège. Vous :","La relâchez tout de suite",["La gardez jusqu’à la visite du garde","La déclarez à la fin de la saison","L’emmenez chez un taxidermiste"],"Un animal que l’on ne visait pas est relâché sur-le-champ. En plus, la chouette est protégée."],
["À partir de quel âge peut-on être piégeur agréé ?","16 ans",["14 ans","18 ans","21 ans"],"L’agrément ne peut pas être donné avant 16 ans, et après une formation d’au moins 16 heures."],
["La déclaration de piégeage en mairie est valable :","3 ans",["3 mois","1 an","À vie"],"Elle est faite avant la pose, visée par le maire, et vaut 3 ans."],
["Un piège qui tue l’animal par noyade est :","Interdit",["En catégorie 1","En catégorie 2","Réservé au ragondin"],"La noyade est interdite depuis 2019. Il ne reste que 4 catégories de pièges."],
["Que doit porter chaque piège d’un piégeur agréé ?","Son numéro de piégeur",["La date de la pose","Le nom de l’animal visé","Le numéro de son permis de chasser"],"Le préfet donne un numéro au piégeur, qui le marque sur ses pièges."],
["Un renard est retenu vivant par la patte, dans un câble déclenché par une palette. C’est :","Un lacet, catégorie 4",["Un collet, catégorie 3","Un piège en X, catégorie 2","Une boîte à fauves, catégorie 1"],"Par la patte avec une palette : c’est le lacet. Le collet, lui, attend l’animal dans son passage, sans palette."],
["Lequel de ces pièges est interdit en France ?","Le piège à mâchoires",["La boîte à fauves","Le piège en X","Le collet à arrêtoir"],"Les pièges à mâchoires sont interdits. Les trois autres sont autorisés, avec des règles."]]);

/* ---------- Chasse : les chiens ---------- */
add('chasse','chiens',21,[
"## Pour ne plus les confondre",
"- Le chien d’arrêt sent le gibier et s’immobilise. Le leveur, lui, ne s’arrête pas : il fait partir le gibier devant le fusil.",
"- Springer et cocker sont des leveurs, même s’ils sont aussi des épagneuls. L’épagneul breton est un chien d’arrêt.",
"- La recherche d’un animal blessé par un conducteur de chien de sang n’est pas un acte de chasse : elle peut se faire même hors période de chasse."],[
["Quel chien fait partir le gibier devant le fusil, sans marquer l’arrêt ?","Le springer",["Le pointer","Le setter anglais","L’épagneul breton"],"Le springer est un leveur, comme le cocker. Les trois autres sont des chiens d’arrêt."],
["Lequel n’est PAS un chien d’arrêt ?","Le cocker",["L’épagneul breton","Le setter irlandais","Le braque allemand"],"Le cocker est un leveur : il fouille les ronciers et fait sortir le gibier."],
["Quelle est la différence entre un chien d’arrêt et un leveur ?","L’un s’immobilise, l’autre fait partir le gibier",["L’un aboie sur la voie, l’autre reste toujours muet","L’un va sous terre, l’autre reste à la surface","L’un suit le sang, l’autre rapporte les canards"],"Le chien d’arrêt se fige pour montrer le gibier. Le leveur le débusque à portée de fusil."],
["Quel chien se fige devant une perdrix ?","Le pointer",["Le labrador","Le springer","Le beagle"],"Le pointer est un chien d’arrêt britannique, comme les setters."],
["Votre chien d’arrêt est immobile, tendu, le nez vers un buisson. Cela veut dire :","Qu’il sent un gibier tout près",["Qu’il est fatigué et veut se reposer","Qu’il a perdu la piste de l’animal","Qu’il vous demande de le rappeler"],"Il est à l’arrêt : à vous d’avancer pour faire partir le gibier."],
["Pour retrouver un sanglier blessé, on appelle un conducteur de :","Chien de sang",["Chien d’arrêt","Chien de terrier","Chien leveur"],"Le chien de sang suit la trace d’un animal blessé, même plusieurs heures après."],
["La recherche d’un animal blessé par un conducteur de chien de sang :","N’est pas un acte de chasse",["Est interdite hors saison de chasse","Exige un bracelet de plan de chasse","Est réservée aux agents de l’OFB"],"Le code de l’environnement le précise : elle peut se faire même en dehors de la période de chasse."],
["Le labrador et le golden retriever sont des chiens :","Rapporteurs",["Leveurs","Courants","D’arrêt"],"« Retriever » veut dire rapporteur : ils vont chercher le gibier tombé, surtout au gibier d’eau."],
["Lequel est assez petit pour entrer dans un terrier de renard ?","Le fox-terrier",["Le beagle","Le cocker","Le braque français"],"Fox-terrier, teckel et jagdterrier sont les chiens de terrier."],
["« Le chien donne de la voix » veut dire qu’il :","Aboie sur la piste du gibier",["Obéit à la voix de son maître","Reste muet à l’arrêt","Gémit parce qu’il est blessé"],"C’est le travail du chien courant : on suit la chasse à l’oreille."],
["Quel duo est bien classé ?","Setter et pointer : chiens d’arrêt",["Springer et cocker : chiens courants","Labrador et golden : chiens de terrier","Beagle et porcelaine : chiens d’arrêt"],"Springer et cocker sont des leveurs, labrador et golden des rapporteurs, beagle et porcelaine des courants."],
["Pour rapporter les canards tombés dans un étang, le plus adapté est :","Un labrador",["Un teckel","Un beagle","Un fox-terrier"],"Bon nageur au poil serré, le labrador est le rapporteur du gibier d’eau."],
["En battue au sanglier, on lance surtout :","Des chiens courants",["Des chiens d’arrêt","Des retrievers","Des lévriers"],"Ils suivent la voie en aboyant et poussent le gibier vers les postés. Le lévrier, lui, est interdit à la chasse."],
["Un teckel qui suit une piste de sang vieille de plusieurs heures travaille comme :","Un chien de sang",["Un chien d’arrêt","Un chien leveur","Un rapporteur"],"Chien de terrier d’origine, le teckel est aussi très utilisé pour la recherche au sang."]]);

/* ---------- Faune : empreintes et indices ---------- */
add('faune','traces',17,[
"## Les autres indices",
"- Boue séchée et poils sur un tronc, à hauteur de genou : un sanglier s’y est frotté après la souille.",
"- Petits trous remplis de crottes près d’un terrier : les pots du blaireau, ses latrines.",
"- Crotte torsadée avec des poils et des noyaux, posée bien en vue sur une pierre : souvent un renard.",
"- Arbre taillé en crayon au bord de l’eau, copeaux au sol : un castor."],[
["Une empreinte à deux pinces fines et pointues, longue de 4 à 5 cm :","Chevreuil",["Cerf élaphe","Sanglier","Daim"],"4 à 5 cm, en forme de cœur : chevreuil. Celle du cerf fait 7 à 9 cm."],
["Une empreinte à deux pinces larges et arrondies, longue de 7 à 9 cm :","Cerf élaphe",["Chevreuil","Chamois","Mouton"],"C’est la plus grande empreinte de nos cervidés, presque le double de celle du chevreuil."],
["Qu’est-ce qui distingue l’empreinte du sanglier de celle d’un cervidé ?","Les gardes marquées, même sur sol dur",["Les griffes marquées devant les pinces","Une seule pince au lieu de deux","L’absence totale de gardes"],"Les gardes du sanglier sont basses et écartées : elles marquent presque toujours. Chez les cervidés, il faut un sol mou."],
["Renard ou chien ? L’empreinte du renard est :","Ovale et étroite",["Ronde et large","Sans griffes","À cinq doigts"],"Celle du chien est plus ronde, avec des doigts écartés. Chez le renard, une croix passe entre les pelotes sans les toucher."],
["Une empreinte ronde à quatre doigts, sans griffes, est celle :","D’un félin",["D’un chien ou d’un renard","D’un blaireau","D’un rongeur"],"Chat forestier et lynx rentrent leurs griffes en marchant. Celles des canidés marquent."],
["Combien de doigts marque l’empreinte du blaireau ?","Cinq",["Deux","Trois","Quatre"],"Cinq doigts alignés devant une large pelote, avec de longues griffes. Renard, chien et chat en marquent quatre."],
["Quelle empreinte montre de longues griffes, bien en avant des doigts ?","Blaireau",["Chat forestier","Lynx boréal","Lapin de garenne"],"Le blaireau creuse beaucoup : ses griffes avant sont longues et marquent nettement."],
["Deux longues marques côte à côte, et derrière elles deux petites. C’est la trace :","D’un lièvre",["D’un renard","D’un chevreuil","D’une fouine"],"Quand il saute, ses pattes arrière se posent devant ses pattes avant : les deux longues sont en tête."],
["Un tronc est couvert de boue séchée et de poils raides, à hauteur de genou. Qui est passé ?","Un sanglier",["Un cerf","Un écureuil","Un chevreuil"],"Après son bain de boue, la souille, le sanglier se frotte aux arbres. Le cervidé, lui, arrache l’écorce avec ses bois."],
["De petits trous remplis de crottes, près d’un terrier, trahissent :","Un blaireau",["Un lapin","Un renard","Une martre"],"Le blaireau est très propre : il creuse des latrines, appelées pots."],
["Un jeune arbre est taillé en pointe au bord de la rivière, avec des copeaux au sol. C’est :","Un castor",["Un ragondin","Une loutre","Un cerf"],"Le castor abat les arbres avec ses incisives. Le ragondin ronge surtout des plantes et creuse les berges."],
["Une crotte torsadée, avec des poils et des noyaux, posée bien en vue sur une pierre :","Renard",["Chevreuil","Lièvre","Sanglier"],"Le renard marque ainsi son territoire. Chevreuil et lièvre laissent de petites crottes rondes ou ovales."]]);

/* ---------- Faune : petit gibier ---------- */
add('faune','petit',22,[
"## Les paires à ne plus confondre",
"- Perdrix grise : face orangée, bec et pattes gris, fer à cheval marron sur le ventre. Perdrix rouge : bec, pattes et tour de l’œil rouges, bavette blanche bordée de noir.",
"- Levraut : naît poilu, les yeux ouverts, à l’air libre. Lapereau : naît nu et aveugle, au fond d’un terrier.",
"- Caille des blés : c’est une migratrice, au contraire des perdrix. Elle passe l’hiver en Afrique."],[
["Perdrix à la face orangée, au bec et aux pattes gris :","La perdrix grise",["La perdrix rouge","La caille des blés","La poule faisane"],"Face orangée et fer à cheval marron : perdrix grise. La rouge a le bec et les pattes rouges."],
["Quel signe ne va PAS avec la perdrix grise ?","Les pattes rouges",["La face orangée","Le fer à cheval marron","La vie en compagnie"],"Pattes et bec rouges, c’est la perdrix rouge. La grise a les pattes grises."],
["Le fer à cheval marron se voit sur :","Le ventre de la perdrix grise",["Le dos du coq faisan","La gorge de la perdrix rouge","La queue de la caille"],"Il est surtout net chez le mâle. C’est le meilleur signe quand l’oiseau est en main."],
["Lièvre ou lapin ? Longues oreilles à bout noir et œil jaune orangé :","Le lièvre",["Le lapin de garenne","Les deux","Aucun des deux"],"Le lapin est plus petit, avec des oreilles courtes sans pointe noire et un œil sombre."],
["À la naissance, le lapereau est :","Nu et aveugle, dans un terrier",["Poilu, les yeux ouverts, dans un gîte","Déjà capable de suivre sa mère","Couvert de duvet, dans un nid"],"C’est l’inverse du levraut, qui naît poilu et les yeux ouverts, à l’air libre."],
["Lequel creuse des terriers ?","Le lapin de garenne",["Le lièvre d’Europe","Le faisan","La perdrix grise"],"Le lièvre se contente d’un gîte, un simple creux au sol."],
["Où le faisan passe-t-il la nuit ?","Perché dans un arbre",["Au milieu des labours, en compagnie","Dans un terrier de lapin","Posé sur l’eau d’un étang"],"On dit qu’il se branche. Les perdrix, elles, dorment au sol, serrées en compagnie."],
["La caille des blés passe l’hiver :","En Afrique",["Dans nos plaines","En Scandinavie","Dans les Alpes"],"C’est une migratrice : elle arrive au printemps et repart à la fin de l’été."],
["Lequel de ces oiseaux est un migrateur ?","La caille des blés",["La perdrix grise","La perdrix rouge","Le faisan de Colchide"],"Les perdrix et le faisan restent toute l’année au même endroit : ils sont sédentaires."],
["La hase est au lièvre ce que la laie est :","Au sanglier",["Au cerf","Au chevreuil","Au blaireau"],"Hase et laie sont les femelles. Pour le cerf, on dit biche ; pour le chevreuil, chevrette."],
["Le jeune lapin s’appelle :","Un lapereau",["Un levraut","Un perdreau","Un chevrillard"],"Levraut pour le lièvre, perdreau pour la perdrix, chevrillard pour le chevreuil."],
["Vous trouvez un lièvre mort, sans aucune blessure. Vous :","Mettez des gants et prévenez la fédération",["Le ramassez à mains nues pour l’enterrer","Le donnez à manger à vos chiens","Le cuisinez, mais bien cuit"],"Il peut porter la tularémie, transmissible à l’homme. Le réseau SAGIR fait analyser ces animaux."]]);

/* ---------- Armes : types ---------- */
add('armes','types',17,[
"## Détente, gâchette, extracteur",
"- On appuie sur la détente. La gâchette est une pièce cachée dans le mécanisme.",
"- L’extracteur soulève l’étui, que l’on retire à la main. L’éjecteur le projette dehors.",
"- Juxtaposé : canons côte à côte. Superposé : l’un au-dessus de l’autre."],[
["Deux canons lisses côte à côte :","Un juxtaposé",["Un superposé","Un drilling","Un express"],"Côte à côte : juxtaposé. L’un au-dessus de l’autre : superposé."],
["Pour tirer, on appuie sur :","La détente",["La gâchette","Le pontet","Le percuteur"],"La gâchette est une pièce interne, que la détente libère. Le pontet est l’arceau qui protège la détente."],
["Sur un fusil, l’extracteur :","Soulève l’étui, que l’on retire à la main",["Projette l’étui loin de l’arme","Bloque la détente quand on ouvre","Pousse la cartouche dans la chambre"],"Celui qui projette l’étui, c’est l’éjecteur."],
["Quelle arme montre le plus vite qu’elle est sans danger ?","Le fusil basculant, une fois ouvert",["Le fusil semi-automatique, sûreté mise","La carabine à verrou, culasse fermée","L’express, canons fermés"],"Ouvert, on voit ses chambres vides. C’est pourquoi on le porte cassé près des autres."],
["Avec un semi-automatique, à chaque pression sur la détente :","Un coup part et l’arme se recharge",["Une rafale part jusqu’à la fin du chargeur","Rien ne part tant qu’on ne manœuvre pas le verrou","Les deux canons partent ensemble"],"Attention : après le tir, une nouvelle cartouche est déjà dans la chambre."],
["Après un tir, une carabine à verrou :","Doit être rechargée à la main",["Se recharge toute seule","S’ouvre toute seule","Se met seule en sûreté"],"On manœuvre le verrou : l’étui sort, puis une nouvelle cartouche entre dans la chambre."],
["Pour tirer un chevreuil à 100 m, l’arme adaptée est :","Une carabine à canon rayé",["Un fusil avec du plomb n°4","Un fusil avec du plomb n°7","Une carabine .22 à percussion annulaire"],"Les rayures font tourner la balle, qui reste précise. Le plomb ne va pas si loin et le .22 annulaire est interdit sur les ongulés."],
["Quelle arme a un canon lisse ET un canon rayé ?","Une mixte",["Un express","Un superposé de chasse","Un juxtaposé"],"L’express a deux canons rayés. Juxtaposé et superposé ont en général deux canons lisses."]]);

add('armes','calibres',19,[
"## Trois règles à connaître",
"- Grand gibier à la carabine : balle expansive, au moins 1 kilojoule à 100 m, et jamais de percussion annulaire (.22 LR).",
"- Cerf, daim, mouflon, chamois, sanglier et chevreuil se tirent à balle ou à l’arc. Pour le chevreuil, le préfet peut autoriser le plomb.",
"- La chevrotine est interdite, sauf rares dérogations."],[
["Une cartouche de calibre 20 glissée par erreur dans un fusil de calibre 12 :","Se coince dans le canon et le bouche",["Part normalement, avec moins de plombs","Ressort toute seule à la fermeture","Empêche simplement l’arme de se fermer"],"Si l’on tire ensuite une cartouche de 12 derrière elle, le canon éclate. On ne mélange jamais les calibres dans ses poches."],
["Sur une boîte de cartouches 12/70, le 70 désigne :","La longueur de la cartouche, en mm",["Le nombre de plombs","La portée utile, en m","Le poids des plombs, en g"],"C’est la longueur de l’étui déplié. Elle ne doit jamais dépasser celle de la chambre."],
["Tirer un chevreuil avec une .22 LR à percussion annulaire est :","Interdit",["Autorisé à moins de 50 m","Autorisé en battue","Autorisé avec une lunette"],"Toute arme à percussion annulaire est interdite pour le tir des ongulés : elle n’est pas assez puissante."],
["À la carabine, la balle destinée à un ongulé doit garder à 100 m au moins :","1 kilojoule",["1 joule","10 kilojoules","Aucun minimum"],"En dessous, on risque de blesser l’animal sans le tuer."],
["La chevrotine est :","Interdite, sauf rares dérogations",["Autorisée partout pour le sanglier","Obligatoire en battue","Réservée au chevreuil"],"Ses gros plombs blessent souvent et portent loin. Une balle est plus sûre et plus efficace."],
["Quels animaux ne se tirent qu’à balle ou à l’arc ?","Cerf, sanglier et chamois",["Lièvre, lapin et faisan","Renard, fouine et martre","Canard, oie et foulque"],"Le grand gibier se tire à balle ou à l’arc. Pour le chevreuil, le préfet peut aussi autoriser le plomb."],
["Le chevreuil peut-il être tiré au plomb ?","Seulement si le préfet l’autorise",["Oui, partout en France","Oui, avec du plomb n°10","Non, jamais"],"La règle générale est la balle ou l’arc. Un arrêté du préfet peut autoriser le plomb dans le département."],
["Par rapport à un plomb n°7, un plomb n°4 est :","Plus gros",["Plus petit","De la même taille","Plus léger"],"Plus le numéro est petit, plus le plomb est gros. Le n°10 est l’un des plus fins."]]);

add('armes','balist',15,[],[
["Rangez ces chokes du plus ouvert au plus serré :","Cylindre, quart, demi, full",["Full, demi, quart, cylindre","Demi, full, quart, cylindre","Quart, cylindre, full, demi"],"Le cylindre n’a aucun étranglement, le full est le plus serré."],
["Avec un full choke, sur un gibier à 10 m :","La gerbe est trop serrée",["La gerbe est trop large","Les plombs n’ont pas de force","Le recul devient dangereux"],"On manque le gibier, ou on l’abîme. À courte distance, on préfère un canon ouvert."],
["Selon la règle pratique, un plomb de 4 mm reste dangereux jusqu’à environ :","400 m",["40 m","4 km","140 m"],"Diamètre en millimètres × 100 = distance dangereuse en mètres."]]);

add('armes','detention',14,[],[
["Les catégories d’armes sont désignées par :","Des lettres : A, B, C",["Des chiffres : 1, 2, 3, 4","Des couleurs : vert, orange, rouge","Des étoiles : une à quatre"],"Lettres pour les armes, chiffres pour les pièges. Les étoiles, ce sont les chokes."],
["Une arme de catégorie C doit être :","Déclarée",["Autorisée par le préfet","Remise à la gendarmerie","Démontée après la saison"],"C’est le cas de la plupart des armes de chasse. L’autorisation du préfet concerne la catégorie B."],
["Un fusil superposé de chasse est classé en catégorie :","C",["A","B","2"],"Catégorie C, soumise à déclaration. Le chiffre 2, c’est une catégorie de piège."]]);

/* ---------- Chasse : modes ---------- */
add('chasse','modes',21,[
"## Affût, approche, billebaude",
"- Affût : je ne bouge pas, j’attends. Approche : j’avance sans bruit vers un animal repéré. Billebaude : je marche devant moi, avec ou sans chien, sans savoir ce que je vais lever.",
"- La vénerie sous terre ouvre le 15 septembre et ferme le 15 janvier. Pour le blaireau, le préfet peut ajouter une période à partir du 15 mai."],[
["Quelle est la différence entre l’affût et l’approche ?","À l’affût on attend, à l’approche on avance",["À l’affût on avance, à l’approche on attend","L’affût est à plusieurs, l’approche à deux","L’affût est à balle, l’approche au plomb"],"Affût : immobile, le gibier vient. Approche : on marche discrètement vers un animal déjà repéré."],
["Vous avancez à petits pas, le vent dans le visage, vers un brocard vu à la jumelle. C’est :","L’approche",["L’affût","La battue","La billebaude"],"L’animal est déjà repéré et vous allez vers lui. Le vent de face emporte votre odeur loin de lui."],
["Vous êtes assis sans bouger au bord d’un champ, au lever du jour. C’est :","L’affût",["L’approche","La billebaude","La passée"],"On attend que le gibier vienne. La passée concerne les canards, sur leurs trajets de vol."],
["Lequel ne se chasse PAS en vénerie sous terre ?","Le lièvre",["Le renard","Le blaireau","Le ragondin"],"Le lièvre ne vit pas dans un terrier. La vénerie sous terre concerne les animaux terrés."],
["La vénerie sous terre se pratique en général :","Du 15 septembre au 15 janvier",["Du 1er mars au 30 juin","Du 15 avril au 30 juin","Toute l’année, sans date"],"Pour le blaireau, le préfet peut ajouter une période à partir du 15 mai."]]);

/* ---------- Faune : migrateurs, grand gibier, prédateurs ---------- */
add('faune','migr',35,[
"## Les paires à ne plus confondre",
"- Bécasse : grosse, bandes sombres en travers de la tête, dans les bois. Bécassine : fine, bandes claires dans la longueur de la tête, dans les marais.",
"- Canards de surface : colvert, sarcelle, souchet, siffleur, pilet, chipeau. Plongeurs : les fuligules, milouin et morillon.",
"- Bécasse : 30 par chasseur et par saison. Tourterelle des bois : un plafond pour tout le pays, suivi dans ChassAdapt."],[
["Long bec, et des bandes sombres en travers du dessus de la tête :","La bécasse des bois",["La bécassine des marais","Le vanneau huppé","La caille des blés"],"En travers pour la bécasse, dans la longueur pour la bécassine."],
["Long bec, et des bandes claires dans la longueur de la tête :","La bécassine des marais",["La bécasse des bois","Le courlis cendré","Le pluvier doré"],"Plus fine que la bécasse, elle vit dans les marais et part en zigzag."],
["Lequel est un canard plongeur ?","Le fuligule milouin",["Le canard colvert","La sarcelle d’hiver","Le canard souchet"],"Les fuligules plongent. Colvert, sarcelle et souchet mangent en surface."],
["Canard à tête rousse, poitrine noire, dos gris et œil rouge :","Le fuligule milouin",["Le fuligule morillon","Le canard siffleur","Le canard colvert"],"Le siffleur a aussi la tête rousse, mais avec le front crème. Le morillon est noir et blanc."],
["Avec son large bec, le canard souchet se nourrit :","En filtrant l’eau en surface",["En plongeant au fond des lacs","En pêchant de gros poissons","En sondant la vase des bois"],"Son bec en spatule retient les petites proies. C’est un canard de surface."],
["Quel pigeon porte une tache blanche de chaque côté du cou ?","Le pigeon ramier",["Le pigeon colombin","Le pigeon biset","La tourterelle turque"],"Le ramier, ou palombe, a aussi une barre blanche sur l’aile. Le colombin n’a pas de blanc."],
["Pour laquelle le plafond de prises est-il commun à tout le pays ?","La tourterelle des bois",["La bécasse des bois","La grive musicienne","L’alouette des champs"],"Quand le plafond est atteint, la chasse s’arrête partout. Pour la bécasse, le compte est par chasseur : 30 par saison."],
["La sarcelle d’hiver mâle porte sur la tête :","Une bande verte autour de l’œil",["Un collier blanc","Une tache blanche sur la joue","Une huppe noire"],"Tête marron barrée de vert. Le collier blanc, c’est le colvert."]]);

add('faune','grand',37,[],[
["Chamois ou mouflon ? De fines cornes noires recourbées en crochet :","Le chamois",["Le mouflon","Le bouquetin","Le daim"],"Celles du mouflon mâle sont épaisses et enroulées en spirale."],
["Les bois du daim mâle adulte sont :","Aplatis en palettes",["Longs et ronds, à nombreuses pointes","Courts, à trois pointes","Enroulés en spirale"],"On dit qu’ils sont palmés. Le cerf a des bois ronds, le chevreuil des bois courts."],
["Quel est le bon ordre, du plus jeune au plus vieux ?","Ragot, tiers-an, quartanier",["Quartanier, tiers-an, ragot","Tiers-an, ragot, quartanier","Ragot, quartanier, tiers-an"],"Ragot de 2 à 3 ans, tiers-an de 3 à 4 ans, quartanier de 4 à 5 ans."],
["Lequel porte des cornes, et non des bois ?","Le mouflon",["Le cerf","Le daim","Le chevreuil"],"Les cornes ne tombent jamais. Les bois des cervidés tombent et repoussent chaque année."],
["La femelle du daim s’appelle :","La daine",["La biche","La chevrette","La laie"],"Biche pour le cerf, chevrette pour le chevreuil, laie pour le sanglier."],
["Sur un chevreuil vu de dos, une tache blanche en forme de haricot indique :","Un mâle",["Une femelle","Un jeune de l’année","Un animal malade"],"Haricot : brocard. Cœur avec un pinceau de poils : chevrette."]]);

add('faune','predat',29,[],[
["La queue du castor est :","Plate, large et écailleuse",["Ronde et fine","Touffue et rousse","Longue et annelée"],"Le ragondin, lui, a une queue ronde comme celle d’un rat."],
["Un gros rongeur nage. Sa queue est ronde et fine. C’est :","Un ragondin",["Un castor","Une loutre","Un blaireau"],"Queue plate : castor, protégé. Queue ronde : ragondin, espèce exotique envahissante."],
["Le blaireau peut-il être classé ESOD ?","Non, mais il reste chassable",["Oui, chaque année par le préfet","Oui, dans toute la France","Non, car il est protégé"],"On peut le chasser à tir ou en vénerie sous terre. Il ne figure dans aucun groupe d’ESOD."],
["Laquelle peut être classée ESOD, département par département ?","La fouine",["Le blaireau","L’écureuil roux","Le hérisson"],"Groupe 2 : renard, fouine, martre, belette, corbeau freux, corneille noire, pie, geai et étourneau."],
["Fouine ou martre ? Gorge blanche, souvent dans les greniers :","La fouine",["La martre","Le putois","L’hermine"],"La martre vit en forêt et porte une bavette jaune orangé."],
["La petite plume rayée de bleu et de noir que l’on trouve en forêt vient :","Du geai des chênes",["Du merle noir","De la pie bavarde","Du pigeon ramier"],"C’est une plume de l’aile. Le reste du geai est brun rosé."]]);

add('lois','police',20,[],[
["L’arrêté ministériel qui classe le renard ou la fouine ESOD est pris pour :","3 ans",["1 an","6 ans","10 ans"],"Le dernier couvre 2026-2029. Le classement du sanglier, du lapin et du ramier, lui, est décidé chaque année par le préfet."]]);

/* ---------- explications réécrites : elles étaient absentes, trop courtes ou répétaient la réponse ---------- */
const E={
'secu-tir-09':"Quelqu’un peut se trouver derrière la haie. Sans voir où finira la gerbe, on ne tire jamais.",
'secu-deplac-07':"Un talus glissant est un obstacle, comme une clôture ou un fossé : on ouvre et on vide l’arme avant de le passer.",
'secu-battue-10':"Le chien court dans l’axe du tir, à quelques mètres. Une balle peut traverser le chevreuil ou le manquer, et le tuer.",
'lois-droit-08':"Ce classement protège des milieux et des espèces. La chasse y reste possible dans la plupart des cas.",
'faune-migr-16':"Les grives sont des oiseaux de passage : leurs dates sont nationales, fixées par arrêté du ministre chargé de la chasse.",
'faune-milieux-17':"Elles complètent les haies et le bocage, surtout en hiver quand la plaine est nue.",
'faune-photos-03':"Très grand, le cou épais, avec des bois longs et ramifiés : c’est le mâle du cerf élaphe.",
'chasse-modes-17':"Il connaît chaque chien, mène la meute et la remet sur la voie quand elle se trompe.",
'secu-tir-03':"Le tireur vise vers le bas : si la balle manque ou traverse l’animal, elle s’arrête dans la terre au lieu de partir au loin.",
'secu-tir-06':"On multiplie le diamètre par 100 : 3 mm donnent 300 m. Un plomb qui n’a plus de force pour tuer peut encore crever un œil.",
'secu-battue-09':"On ne charge qu’une fois posté, après le signal. En chemin, l’arme est ouverte et vide pour que tout le monde le voie.",
'secu-groupe-03':"En pivotant à l’horizontale, les canons balaieraient les voisins de ligne. On les lève, on se retourne, puis on épaule.",
'secu-groupe-05':"Derrière un oiseau bas, il peut y avoir un chien, un traqueur ou un promeneur. On attend qu’il se détache sur le ciel.",
'secu-secours-05':"Sur le côté, la langue et les vomissements ne bouchent pas la gorge. On surveille la respiration jusqu’aux secours.",
'secu-secours-08':"L’alcool ralentit les réflexes et fait perdre de la chaleur, même s’il donne l’impression de réchauffer.",
'armes-types-04':"L’express est une arme de grand gibier : deux coups à balle très rapides. La mixte a un canon lisse et un canon rayé.",
'armes-types-06':"Elle tire du plomb ou une balle selon le gibier qui se présente. Deux canons rayés, ce serait un express.",
'armes-types-08':"C’est l’arceau de métal autour de la détente. Il évite qu’une branche ou un doigt ne fasse partir le coup.",
'armes-types-09':"C’est l’arrière du canon. Elle doit être au moins aussi longue que la cartouche une fois dépliée.",
'armes-types-16':"C’est la petite bille au bout du canon. On aligne l’œil, la bande et le guidon sur la cible.",
'armes-calibres-02':"Avec une livre de plomb, on fait 12 billes du diamètre d’un canon de 12, et 20 billes plus petites pour un 20. Voilà pourquoi le 12 est plus gros.",
'armes-calibres-03':"Le premier nombre est le diamètre de la balle, 7 mm. Le second est la longueur de l’étui, 64 mm.",
'armes-calibres-04':"Plus le numéro est grand, plus le plomb est petit : n°10 pour la bécassine, n°4 pour le canard.",
'armes-calibres-12':"Une charge de petits plombs forme une gerbe dense, utile sur un oiseau minuscule et rapide.",
'armes-calibres-15':"Ces noms parlent du diamètre de la balle et de l’étui. Les fusils, eux, ont des calibres 12, 16, 20 ou 28.",
'armes-balist-01':"C’est un rétrécissement au bout du canon. Plus il est serré, plus les plombs restent groupés loin.",
'armes-balist-03':"En sous-bois, on tire vite et de près. Un canon ouvert donne une gerbe large, qui pardonne davantage.",
'armes-balist-06':"Le banc d’épreuve de Saint-Étienne a tiré des cartouches très puissantes pour vérifier que l’arme résiste.",
'armes-balist-08':"Moins il y a d’étoiles, plus c’est serré : une étoile, full choke ; quatre étoiles, quart de choke.",
'armes-balist-10':"C’est une bonne distance de chasse : en dessous et un peu au-delà, l’écart avec le point visé reste faible.",
'armes-detention-01':"La catégorie C est soumise à déclaration. La A est interdite, la B demande une autorisation du préfet.",
'lois-permis-03':"La validation se fait chaque année auprès de la fédération départementale des chasseurs, au guichet ou en ligne.",
'lois-permis-05':"La campagne de chasse ne suit pas l’année civile. Une validation annuelle s’arrête donc toujours au 30 juin.",
'lois-permis-09':"La fédération forme les candidats. L’examen, lui, est passé devant un inspecteur de l’OFB.",
'lois-droit-01':"Il est attaché à la propriété du sol. Le propriétaire peut chasser, louer ce droit ou l’apporter à une association.",
'lois-droit-07':"C’est le droit de non-chasse. Il doit alors signaler l’interdiction de chasser sur son terrain.",
'lois-droit-09':"Chaque parc national a sa réglementation, mais son cœur est d’abord un espace de protection.",
'lois-droit-10':"Le bail de chasse vous donne le droit de chasser, pas la propriété du bois, qui reste à son propriétaire.",
'lois-temps-03':"C’est l’heure du soleil au chef-lieu du département qui compte. La passée au gibier d’eau a ses propres horaires.",
'lois-temps-05':"On ajoute une heure à l’heure du coucher : 17 h 10 + 1 h = 18 h 10, à l’heure du chef-lieu.",
'lois-temps-06':"On retire une heure à l’heure du lever : 7 h 50 − 1 h = 6 h 50, à l’heure du chef-lieu.",
'lois-temps-08':"Affaiblis et regroupés sur les derniers points d’eau libre, les oiseaux ne pourraient plus fuir sans s’épuiser.",
'lois-gestion-01':"Il est obligatoire pour les cervidés et les ongulés de montagne : cerf, chevreuil, daim, chamois, mouflon.",
'lois-gestion-02':"Pour les cervidés, il est obligatoire partout. Pour le sanglier, chaque département choisit de l’appliquer ou non.",
'lois-gestion-04':"C’est le nombre maximal d’animaux qu’un chasseur peut prendre sur une période et un territoire donnés.",
'lois-gestion-10':"Le minimum évite les dégâts, le maximum protège l’espèce. Chaque animal tiré reçoit un bracelet.",
'lois-police-11':"Trop rapide, il ne laisserait aucune chance au gibier. La chasse au lévrier est interdite dans toute la France.",
'faune-grand-05':"La boue le rafraîchit et le débarrasse des parasites. Il se frotte ensuite aux arbres voisins.",
'faune-grand-07':"Il fouille le sol avec son groin, le boutoir, pour trouver racines, vers et glands. D’où le mot boutis.",
'faune-grand-10':"À sa deuxième année, le cerf porte deux pointes sans ramification, comme deux dagues.",
'faune-grand-12':"Les bois du cerf tombent de février à avril, puis repoussent sous le velours jusqu’à l’été.",
'faune-grand-17':"Le pinceau de poils, bien visible en hiver, est propre à la femelle. Le brocard a un miroir en haricot.",
'faune-grand-19':"Cerf, chevreuil et daim ont des bois. Chamois, mouflon et bouquetin ont des cornes, qu’ils gardent toute leur vie.",
'faune-grand-20':"C’est le nom du chamois des Pyrénées, un peu plus petit que celui des Alpes.",
'faune-petit-01':"Le lapin a des oreilles plus courtes, sans pointe noire, et il vit dans des terriers.",
'faune-petit-03':"Hase pour la femelle, bouquin pour le mâle, levraut pour le petit.",
'faune-migr-03':"La nuit, elle sonde la terre humide des prairies avec son long bec. Le jour, elle se repose au bois.",
'faune-migr-04':"C’est le plus gros de nos pigeons. Le demi-collier noir, c’est la tourterelle turque.",
'faune-migr-05':"C’est son nom dans le Sud-Ouest, où il est chassé à l’automne depuis les palombières.",
'faune-predat-08':"Tous les rapaces sont protégés en France, de jour comme de nuit : buse, faucon, épervier, chouette, hibou.",
'faune-predat-25':"Ces grands échassiers sont protégés. En vol, on les reconnaît à leur cou tendu, alors que le héron replie le sien.",
'faune-milieux-14':"Ce minuscule parasite creuse des galeries sous la peau. Il peut passer au chien, d’où l’intérêt des gants.",
'faune-photos-07':"Pelage tacheté en été et bois aplatis en palettes chez le mâle : c’est le daim.",
'faune-photos-25':"Son bec élargi au bout, en forme de spatule, ne se trouve sur aucun autre canard.",
'faune-photos-40':"Seul petit mammifère de nos campagnes au dos couvert de piquants. Il est protégé.",
'faune-statut-04':"Le hérisson est protégé partout en France. Il est interdit de le tuer, de le capturer ou de le transporter.",
'faune-statut-05':"L’écureuil roux est protégé partout en France, même quand il visite les noisetiers des jardins.",
'faune-statut-29':"Le faisan est un petit gibier. Ses dates et ses quotas sont fixés dans chaque département.",
'faune-statut-40':"La fouine est un gibier. Elle peut aussi être classée ESOD dans certains départements.",
'faune-statut-45':"Le lynx est strictement protégé. On le trouve surtout dans le Jura, les Vosges et les Alpes.",
'faune-statut-47':"La cigogne blanche est protégée, comme tous les grands échassiers.",
'faune-traces-04':"Entre le chevreuil et le cerf : 5 à 7 cm, avec des pinces étroites et allongées.",
'faune-traces-08':"Un félin rentre ses griffes : elles ne marquent pas. À 7 à 9 cm, c’est trop grand pour un chat.",
'faune-traces-09':"Environ 4 cm, ronde et sans griffes : un petit félin. Le renard a une empreinte ovale avec des griffes.",
'faune-traces-11':"Cinq doigts en éventail et une palmure parfois visible. Le ragondin a un pied arrière bien plus long.",
'chasse-modes-07':"Des chiens de terrier localisent l’animal sous terre, puis l’équipage creuse pour l’atteindre.",
'chasse-modes-09':"Ce sont des abris fixes au bord de l’eau, d’où l’on guette les canards, souvent la nuit.",
'chasse-modes-11':"C’est un poste installé dans les arbres, sur le passage des palombes, surtout dans le Sud-Ouest.",
'chasse-chiens-03':"Il suit la voie et mène en donnant de la voix. Le chien d’arrêt, lui, reste muet et s’immobilise.",
'chasse-chiens-08':"Ils fouillent les ronciers et font partir le gibier à portée de fusil, sans marquer l’arrêt.",
'chasse-chiens-12':"C’est un braque allemand à poil dur, polyvalent : il arrête, rapporte et cherche au sang.",
'chasse-chiens-16':"« Retriever » veut dire rapporteur. Il a la bouche douce et n’abîme pas le gibier, comme le labrador.",
'chasse-vocab-06':"C’est le point de départ de la recherche : on y cherche sang, poils ou os, sans piétiner.",
'chasse-vocab-18':"C’est la récompense de la meute à la fin de la chasse, une fois l’animal pris.",
'chasse-apres-01':"Poursuivi trop tôt, un animal blessé fuit très loin. En attendant, il se couche, et la piste reste lisible pour le chien.",
'chasse-apres-03':"Un sanglier blessé peut se relever et charger. Par l’arrière, on voit s’il bouge encore, l’arme prête.",
'chasse-apres-05':"Les intestins chauds gâtent vite la viande. On vide l’animal dans l’heure, puis on le laisse refroidir à l’air.",
'chasse-apres-06':"Le plastique garde la chaleur et l’humidité, et la viande tourne. Il faut de l’ombre et de l’air.",
'chasse-apres-09':"Un organe anormal peut signaler une maladie. On ne mange pas l’animal et on prévient la fédération.",
'chasse-apres-10':"Il faut une distance, un angle et une munition adaptés. Sinon, on s’abstient : un tir manqué fait souffrir.",
'chasse-apres-13':"L’air des poumons se mélange au sang et le fait mousser. L’animal est en général retrouvé pas très loin."};
D.forEach(t=>t.subs.forEach(s=>s.Q.forEach(q=>{if(E[q.id])q.e=E[q.id]})));
window.__E3=Object.keys(E);
})();
