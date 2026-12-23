# Chassapprend

Appli de révision de l'examen du permis de chasser, à la manière de Duolingo : une leçon courte, des questions, et les erreurs qui reviennent jusqu'à ce qu'elles soient acquises.

Elle fonctionne entièrement sans réseau, sur le web, sur Android et sur iPhone.

<p>
  <img src="docs/accueil.jpg" width="200" alt="Accueil : Hubert dans sa clairière enneigée, bouton Réviser, niveau estimé">
  <img src="docs/programme.jpg" width="200" alt="Programme : leçons à travailler et 5 thèmes illustrés">
  <img src="docs/question.jpg" width="200" alt="Question de reconnaissance : une photo d'un bord à l'autre et quatre réponses">
  <img src="docs/correction.jpg" width="200" alt="Correction : la bonne réponse et la réponse choisie, côte à côte">
  <img src="docs/bilan.jpg" width="200" alt="Bilan d'une série : note, XP et points à retenir">
  <img src="docs/profil.jpg" width="200" alt="Hubert : rang, quêtes du jour, garde-robe et badges">
</p>

## Ce que fait l'appli

- **Un accueil sur un seul écran** : Hubert dans son décor, un gros bouton « Réviser », le niveau estimé, quatre raccourcis (examen blanc, animaux, empreintes, erreurs) et l'objectif du jour. Il tient sans défiler du plus petit iPhone au grand écran.
- **« Réviser » choisit les 10 questions** : d'abord les erreurs (40 % au plus), puis ce qui est sur le point d'être oublié et les leçons fragiles, puis du nouveau, sans enchaîner deux fois la même leçon. Une question ratée revient en fin de série. Avec une date d'examen (facultative), les révisions se resserrent à mesure qu'elle approche et l'appli conseille un rythme. Longueur réglable : 5, 10 ou 20.
- **Un niveau estimé sur 10** : la note qu'on aurait aujourd'hui aux 10 questions, d'après la réussite par leçon et le temps passé depuis la dernière bonne réponse. Il baisse un peu quand on ne révise pas.
- **Trois onglets** : Réviser, Programme (leçons à travailler, 5 thèmes, Nature à part) et Hubert (rang, quêtes, garde-robe, badges). Les réglages sont derrière la roue dentée.
- **Hubert, la mascotte** : un sanglier qui réagit à chaque réponse (content, déçu, épaté par un combo), saute de joie en fin de série et s'endort quand ta série de jours est en danger. Il est aussi l'icône de l'appli. Son bandana orange fluo rappelle la tenue de sécurité des chasseurs. Il est dessiné en aplats, à la manière des applis de jeu : volumes par ombres et reflets (lumière venant d'en haut à gauche), crinière en éventail, touffes de poils sur les joues, groin éclairé par dessus, sabots fendus, défenses en croissant. Il cligne des yeux, remue les oreilles, s'écrase et s'étire quand il saute ; de profil, il hoche la tête et frétille de la queue en galopant.
- **Des corrections pour comparer** : quand on se trompe, la photo de ce qu'on a choisi s'affiche à côté de la bonne réponse (cadres rouge et vert), pour les questions avec photo, les questions écrites et les cris. 51 photos libres de droits ont été ajoutées pour les animaux et plantes qui n'en avaient pas (`site/d-photos-choix.js`, scripts dans `nature/photos-choix/`).
- **Photos agrandissables** : toucher une photo, en question ou en correction, l'ouvre en plein écran sans passer à la suite. Dans une correction, les deux photos s'ouvrent ensemble pour comparer ; un toucher en isole une, un autre zoome.
- **Une animation d'ouverture** d'environ 2 secondes, jouée dans le décor même de l'accueil. Un tas de neige tremble, le bonnet puis les yeux d'Hubert en sortent, il regarde à gauche et à droite, se tasse, puis jaillit en faisant voler la neige. Il retombe, son bonnet se repose sur sa tête un instant après, et il s'ébroue pendant que « Réviser » monte. De février à novembre, le tas est fait de feuilles mortes. Un toucher la passe, et elle ne s'affiche pas si l'appareil demande moins d'animations.
- **Hubert vivant, en volume** : son dessin est posé sur un corps arrondi en trois dimensions (`H3` dans `site/index.html`). Quand il tourne la tête, le groin avance et les yeux glissent sur le crâne ; le corps s'écrase et se tord ; les oreilles, le ventre et le pompon suivent avec du retard, le bonnet n'est que posé. Sur l'accueil (`LIVE`), il respire, cligne, suit des yeux ce qui tombe. Au repos, on retrouve exactement le dessin d'origine : un test compare les images.
- **Il joue avec les flocons** : il en attrape un avec la langue, un autre se pose sur son groin et le fait éternuer, la neige s'accumule sur son bonnet jusqu'à ce qu'il s'ébroue. On peut lui toucher le groin, le chatouiller, le caresser, le faire sauter (quatre appuis rapides) ou souffler les flocons du doigt. De mars à août, ce sont des aigrettes de pissenlit ; en automne, des feuilles.
- **Thème de Noël, chaque année en décembre et janvier** : neige qui tombe (jamais pendant une série), sapins décorés dans l'en-tête (boules, guirlandes qui scintillent, étoile), sol enneigé, « cadeau du jour » à la place du coffre, bonnet de Noël offert à Hubert, vœux d'Hubert sur l'accueil (« Joyeux Noël ! » puis « Bonne année ! »), et tas de neige dans l'ouverture. Réglage « Décor de Noël » pour le couper ; tout disparaît seul le 1er février.
- **Hubert grandit avec toi** : un dessin par rang. Il commence en marcassin rayé, puis vient le pelage roux, puis les défenses qui poussent, et enfin le museau gris du vieux solitaire. Les rangs à venir restent en silhouette jusqu'à ce qu'on les atteigne.
- **Un retour haptique pour chaque événement** : petite sélection (réponse choisie, onglet, réglage), action (lancer une série), bonne réponse, erreur, combo, gain (quête, achat), secousses puis ouverture du coffre, fin de série réussie et passage de rang, le plus marqué. Sur iPhone, ce sont les retours natifs (sélection, impact, notification). Sur Android, une passerelle native règle l'intensité de chaque vibration (`android/projet/smali/.../Hap.smali`). Tout se coupe dans les réglages.
- **Des bonus à la Duolingo** :
  - **Combos** : +10 XP toutes les 5 bonnes réponses d'affilée.
  - **Sans faute** : +20 XP pour une série parfaite.
  - **Quêtes du jour** : 3 défis par jour (un facile, un ciblé, un plus dur), les mêmes sur tous tes appareils, récompensés en glands.
  - **Coffre du jour** : il s'ouvre quand l'objectif du jour est atteint et contient des glands ou des XP.
- **Les rangs du sanglier**, selon tes XP : Marcassin, Bête rousse, Bête de compagnie, Ragot, Tiers-an, Quartanier, puis Solitaire. Ce sont aussi des mots de l'examen.
- **14 badges** à débloquer : Premiers pas, Sans faute, Fine gâchette, Œil de lynx, Oreille fine, Sécurité d'abord, Jour J…
- **La garde-robe d'Hubert** : les glands achètent des accessoires (bonnet de Noël, nœud papillon, lunettes de soleil, casquette orange, couronne de chêne).
- **Une seule grammaire de mouvement** (`MO`) : on entre plus loin par la droite, on revient par la gauche à l'endroit quitté, une série monte du bas et y redescend, les questions se suivent de côté. Le nouvel écran répond au doigt tout de suite. Hubert réagit à chaque réponse ; le score se compte à la fin ; les glands gagnés volent jusqu'au compteur ; un nouveau rang a sa grande scène ; une photo s'agrandit depuis sa vignette. Rien ne bouge si l'appareil demande moins d'animations, et les calculs s'arrêtent dès qu'Hubert n'est plus à l'écran.
- **Des sons courts** : bonne réponse, erreur, combo, fin de série, coffre. Ils se coupent dans les réglages.

- **Le programme officiel** : 5 thèmes, 28 leçons et 644 questions originales, dont une leçon sur les pièges et leurs 4 catégories, et des questions à l'envers. Les thèmes sont Sécurité, Armes & munitions, Lois & règlements, Faune & habitats et La chasse. Les questions sont rédigées pour l'appli d'après le programme de l'OFB ; elles ne reprennent pas celles de l'appli officielle ChassExam de la FNC, qui reste un bon complément.
- **Des réponses qui ne se devinent pas** : les mauvaises réponses ont la même longueur et le même niveau de détail que la bonne, pour qu'on ne puisse pas trouver la réponse à sa seule longueur.
- **Des examens blancs** comme le vrai : 10 questions, dont une éliminatoire.
- **La reconnaissance des animaux** sur 47 espèces, avec au moins 5 photos différentes par animal. L'appli en tire une au hasard à chaque série, pour apprendre à reconnaître l'animal et pas une photo. On y trouve aussi le sexe et l'âge (brocard, chevrette, faisane, marcassin…) et le statut de chaque espèce : chassable, protégée ou ESOD.
- **Des schémas d'empreintes** à l'échelle pour 18 animaux.
- **Un lexique** de 223 mots techniques (banc national d'épreuve, souille, boutis, ACCA, marcescence…). Ils sont expliqués directement dans les corrigés.
- **Une progression** avec XP, jours de série, objectif du jour et questions maîtrisées. Elle est enregistrée sur l'appareil, et la remise à zéro demande une double confirmation.
- **Ta semaine** : les réponses des 7 derniers jours, avec la ligne de l'objectif du jour.
- **Réglages** (roue dentée) : objectif du jour (10, 15, 25 ou 40 questions), date d'examen, longueur des séries, thème, sons, vibrations, décor de Noël.
- **« À travailler »** : les leçons où il reste des erreurs, ou dont la réussite passe sous 86 %, avec leur pourcentage et une série ciblée.
- **Revenir en arrière pendant une série** : la flèche ‹ rouvre les questions déjà répondues avec leur corrigé ; depuis le bilan, « Revoir les questions ».
- **Photo de l'animal après un cri** : le corrigé montre la photo de l'animal entendu (et celle de l'animal choisi en cas d'erreur).
- **La synchronisation entre appareils** : Réglages, « Synchroniser ». On copie un code sur un appareil (site, Android ou iPhone) et on le colle sur l'autre. Les deux progressions sont fusionnées sans rien perdre : pour chaque question, la réponse la plus récente compte ; glands, badges, quêtes et garde-robe d'Hubert suivent aussi.
- **Une partie Nature**, en bas de l'onglet Programme, hors programme de l'examen : 11 leçons et 252 questions sur les arbres, les plantes (toxiques, comestibles, protégées), les champignons, la petite faune et les milieux. Elle compte 80 espèces avec 3 photos chacune et 33 cris et chants à reconnaître à l'oreille. On peut faire des séries Nature seule, à l'oreille, en photos, ou mêlées aux questions du permis. Sa progression est comptée à part, sans toucher aux 644 questions de l'examen.
- **Comparer après une erreur** : sur une photo ratée, la photo de l'animal choisi s'affiche à côté de la bonne ; sur un cri raté, les deux cris sont à écouter l'un après l'autre.
- **Des cris sans autres oiseaux derrière** : le grand corbeau vient d'un enregistrement de la British Library (trois « krok » graves puis une série de « kraa »), avec le fond atténué entre les cris (`nature/sons/corbeau.sh`). Pour le coucou et la tourterelle des bois, les aigus où chantaient d'autres oiseaux sont coupés (réglages dans `nature/sons/sel.json`).
- **Un thème clair ou sombre** qui suit le réglage du téléphone ou de l'ordinateur, sur le site, Android et iPhone.
- **Un geste rapide** : deux touches pour répondre, une troisième pour continuer, sans bouger le doigt.
- **Les boutons toujours sous le pouce** : en question, en correction et en leçon, « Vérifier », « Continuer », « Me tester » et « Leçon suivante » restent collés en bas de l'écran, même quand le corrigé est long ; plus besoin de défiler pour avancer. La flèche ‹ pour relire la question précédente y est aussi. `tests/reach.js` vérifie, sur trois tailles de téléphone, que le bouton est visible sans défiler pour plus de 300 questions et toutes les leçons.

## Couleurs

Chaque couleur a un rôle, le même partout (thèmes clair et sombre) :

| Rôle | Couleur | Exemples |
|---|---|---|
| Structure | vert forêt `#1b4a34`, vert action `#22694a` | boutons, onglet actif, progression acquise |
| Marque | vert mousse `#7fae5b` | icône, démarrage |
| Action | orange du gilet fluo `#ff6a13` | « Réviser », avancée d'une série, bandana d'Hubert |
| Récompenses | or `#f5b82e` | XP gagnés, combos, médailles, coffre |
| Réussite / erreur | vert `--ok`, rouge `--ko` | réponses, quêtes terminées |

Cinq tailles de texte (13, 15, 17, 22 et 32 px), en Rubik pour les titres et Figtree pour la lecture, deux polices libres (OFL) livrées dans `site/fonts/`. Les thèmes ont chacun leur illustration, dessinée en SVG comme Hubert.

Les badges sont des pictogrammes dessinés (vert forêt sur médaille or), pas des emoji.

## Installer

| Appareil | Comment |
|---|---|
| **Android** | Télécharger l'APK de la dernière version et l'ouvrir sur le téléphone (autoriser l'installation d'applis inconnues). Une nouvelle version s'installe par-dessus l'ancienne sans perdre la progression. |
| **iPhone** | Ouvrir `ios/PermisChasse/PermisChasse.xcodeproj` dans Xcode et lancer sur l'iPhone branché. Le pas à pas est dans [`ios/PermisChasse/LISEZMOI.txt`](ios/PermisChasse/LISEZMOI.txt). Avec un compte Apple gratuit, l'appli doit être réinstallée tous les 7 jours. |
| **Navigateur** | Ouvrir `site/index.html` depuis un petit serveur local, par exemple `python3 -m http.server` dans `site/`. Au premier lancement, les photos sont mises en cache, puis tout marche hors ligne. |

## Organisation du dépôt

```
site/        L'appli : index.html, questions (d-*.js), espèces et photos (d-especes*.js, img/),
             partie Nature (d-nature*.js, img/n_*, sons dans snd/)
android/     Projet Android (apktool) : WebView qui charge site/ depuis les fichiers de l'appli
ios/         Projet Xcode (SwiftUI + WKWebView), même principe
photos/      Scripts de sélection et de téléchargement des photos (Wikimedia Commons)
nature/      Mêmes scripts pour les photos et les sons de la partie Nature
tests/       Tests Playwright sur écran de téléphone, sans réseau (dont a11y.js : audit d'accessibilité axe-core ; animtest.js : animations ;
             pas-a-pas.js : banc qui arrête le temps pour regarder un mouvement image par image)
contenu/     Réécriture des mauvaises réponses trop courtes (opts*.py, appliqués par apply_opts.py)
mascotte/    Dessin d'Hubert (SVG généré en JavaScript) et génération des icônes
docs/        Captures d'écran de ce README
publication/ Préparation du site publié en artifact (un seul fichier de données)
```

`site/` est la source de tout le reste : Android et iPhone en sont des copies, avec quelques réglages propres à chaque plateforme.

## Construire

```sh
# Android : prépare le dossier www, assemble puis signe l'APK
python3 android/assets.py
java -jar apktool.jar b android/projet -o out/unsigned.apk
java -jar uber-apk-signer.jar -a out/unsigned.apk -o out/signed

# iPhone : à lancer après l'étape Android, puis ouvrir le projet dans Xcode
python3 ios/ios_www.py
```

Outils nécessaires : Python 3, Java, [apktool](https://apktool.org) et [uber-apk-signer](https://github.com/patrickfav/uber-apk-signer) pour Android, Xcode pour l'iPhone.

Les tests se lancent avec Node et Playwright, par exemple `node tests/multiphoto.js`.

## Photos et crédits

Les 476 photos (236 pour le permis, 240 pour la partie Nature) et les 33 sons viennent de [Wikimedia Commons](https://commons.wikimedia.org), sous licences libres (CC BY, CC BY-SA, CC0 ou domaine public). Beaucoup de sons y ont été déposés depuis la base xeno-canto ; ils ont été raccourcis et normalisés pour l'appli. Les schémas d'empreintes ont été dessinés pour l'appli.

L'auteur, la licence et le lien de chaque photo et de chaque son sont dans l'appli, page « Crédits photos et sons », et dans `site/d-especes.js`, `site/d-especes-plus.js`, `site/d-nature-photos.js` et `site/d-nature-sons.js`.

Au démarrage, l'appli ne charge plus aucune photo : elles arrivent ensuite en tâche de fond et restent en mémoire pour le hors ligne. Les 66 photos de comparaison sont dans `site/img/x/`.

Sur le site publié, ces 66 photos sont regroupées dans un fichier (`publication/img_pack.py`), les 33 sons dans un autre (`nature/sons/snd_pack.py`) et les fichiers de questions `d-*.js` dans un seul `data-NN.js` (`publication/artbuild.py`), car une version d'artifact est limitée à 512 fichiers. Les applis Android et iPhone gardent un fichier par son et par thème.

## Avertissement

Cette appli est un outil de révision personnel. Elle ne remplace ni la formation obligatoire ni les textes officiels. En cas de doute, ce sont la réglementation en vigueur et les arrêtés de ton département qui font foi.
