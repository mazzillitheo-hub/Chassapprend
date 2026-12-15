# Chassapprend

Appli de révision de l'examen du permis de chasser, à la manière de Duolingo : une leçon courte, des questions, et les erreurs qui reviennent jusqu'à ce qu'elles soient acquises.

Elle fonctionne entièrement sans réseau, sur le web, sur Android et sur iPhone.

<p>
  <img src="docs/accueil.jpg" width="200" alt="Accueil : Hubert le sanglier, série du jour, quêtes du jour">
  <img src="docs/bilan.jpg" width="200" alt="Bilan d'une série : XP, combos, coffre du jour, quêtes, badges">
  <img src="docs/profil.jpg" width="200" alt="Profil : rang du sanglier, badges et garde-robe d'Hubert">
  <img src="docs/question.jpg" width="200" alt="Question de reconnaissance : quel est ce canard ?">
  <img src="docs/lecon-photos.jpg" width="200" alt="Leçon : fiches avec plusieurs photos par animal">
  <img src="docs/lexique.jpg" width="200" alt="Mots à connaître expliqués pendant la série">
</p>

## Ce que fait l'appli

- **Hubert, la mascotte** : un sanglier qui réagit à chaque réponse (content, déçu, épaté par un combo), saute de joie en fin de série et s'endort quand ta série de jours est en danger. Il est aussi l'icône de l'appli. Son bandana orange fluo rappelle la tenue de sécurité des chasseurs. Il est dessiné en aplats, à la manière des applis de jeu : volumes par ombres et reflets (lumière venant d'en haut à gauche), crinière en éventail, touffes de poils sur les joues, groin éclairé par dessus, sabots fendus, défenses en croissant. Il cligne des yeux, remue les oreilles, s'écrase et s'étire quand il saute ; de profil, il hoche la tête et frétille de la queue en galopant.
- **Des corrections pour comparer** : quand on se trompe, la photo de ce qu'on a choisi s'affiche à côté de la bonne réponse (cadres rouge et vert), pour les questions avec photo, les questions écrites et les cris. 51 photos libres de droits ont été ajoutées pour les animaux et plantes qui n'en avaient pas (`site/d-photos-choix.js`, scripts dans `nature/photos-choix/`).
- **Photos agrandissables** : toucher une photo, en question ou en correction, l'ouvre en plein écran sans passer à la suite. Dans une correction, les deux photos s'ouvrent ensemble pour comparer ; un toucher en isole une, un autre zoome.
- **Une animation d'ouverture** d'environ 2 secondes, sur le vert de l'icône. Hubert tombe, rebondit, pivote de profil, galope sur place en dérapant (pattes qui tournent, poussière), puis démarre au même rythme et sort par la droite. La caméra le suit : l'écran vert et le sol défilent vers la gauche sous ses pattes et l'accueil arrive par la droite. Un toucher la passe, et elle ne s'affiche pas si l'appareil demande moins d'animations. Sur Android, le fond de démarrage est du même vert, pour enchaîner sans saut depuis l'icône.
- **Thème de Noël, chaque année en décembre et janvier** : neige qui tombe (jamais pendant une série), sapins décorés dans l'en-tête (boules, guirlandes qui scintillent, étoile), sol enneigé, « cadeau du jour » à la place du coffre, bonnet de Noël offert à Hubert, vœux dans l'intro (« Joyeux Noël ! » puis « Bonne année ! »). Dans l'intro, Hubert court dans la neige et en projette derrière lui. Réglage « Décor de Noël » pour le couper ; tout disparaît seul le 1er février.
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
- **Des animations et des sons courts** : barres qui se remplissent, confettis, coffre qui s'ouvre. Les sons peuvent se couper dans les réglages, et les animations suivent le réglage « réduire les animations » de l'appareil.

- **Le programme officiel** : 5 thèmes, 27 leçons et 538 questions originales. Les thèmes sont Sécurité, Armes & munitions, Lois & règlements, Faune & habitats et La chasse. Les questions sont rédigées pour l'appli d'après le programme de l'OFB ; elles ne reprennent pas celles de l'appli officielle ChassExam de la FNC, qui reste un bon complément.
- **Des réponses qui ne se devinent pas** : les mauvaises réponses ont la même longueur et le même niveau de détail que la bonne, pour qu'on ne puisse pas trouver la réponse à sa seule longueur.
- **Des séries de 10 questions** qui mélangent erreurs, révisions du jour et nouvelles questions. Une question ratée revient à la fin de la série, puis les jours suivants.
- **Des examens blancs** comme le vrai : 10 questions, dont une éliminatoire.
- **La reconnaissance des animaux** sur 47 espèces, avec au moins 5 photos différentes par animal. L'appli en tire une au hasard à chaque série, pour apprendre à reconnaître l'animal et pas une photo. On y trouve aussi le sexe et l'âge (brocard, chevrette, faisane, marcassin…) et le statut de chaque espèce : chassable, protégée ou ESOD.
- **Des schémas d'empreintes** à l'échelle pour 18 animaux.
- **Un lexique** de 218 mots techniques (banc national d'épreuve, souille, boutis, ACCA, marcescence…). Ils sont expliqués directement dans les corrigés.
- **Une progression** avec XP, jours de série, objectif du jour et questions maîtrisées. Elle est enregistrée sur l'appareil, et la remise à zéro demande une double confirmation.
- **« Prêt pour l'examen »** : une jauge sur l'accueil estime ta préparation à partir de la maîtrise de chaque thème et de tes derniers examens blancs (une question éliminatoire ratée pèse lourd), et nomme ton point faible.
- **Ta semaine** : les réponses des 7 derniers jours, avec la ligne de l'objectif du jour.
- **Réglages** (onglet Plus) : objectif du jour (10, 15, 25 ou 40 questions, synchronisé entre appareils), thème automatique, clair ou sombre, et vibrations à chaque réponse sur téléphone.
- **Quatre onglets en bas de l'écran** : Accueil (série du jour, leçon suivante, leçons à travailler, progression par thème), Leçons (« À travailler », puis le programme thème par thème et la Nature), S'entraîner (toutes les séries : points faibles, reconnaissance, examen blanc, par thème, Nature, répertoire) et Plus (chiffres, semaine, réglages, synchronisation, lexique, examen, crédits).
- **« À travailler »** : les leçons où tu as des questions ratées en ce moment, avec « Corriger » pour une série ciblée sur la leçon.
- **Revenir en arrière pendant une série** : la flèche ‹ rouvre les questions déjà répondues avec leur corrigé ; depuis le bilan, « Revoir les questions ».
- **Photo de l'animal après un cri** : le corrigé montre la photo de l'animal entendu (et celle de l'animal choisi en cas d'erreur).
- **La synchronisation entre appareils** : onglet Plus, « Synchroniser ». On copie un code sur un appareil (site, Android ou iPhone) et on le colle sur l'autre. Les deux progressions sont fusionnées sans rien perdre : pour chaque question, la réponse la plus récente compte ; glands, badges, quêtes et garde-robe d'Hubert suivent aussi.
- **Une partie Nature**, dans l'onglet Leçons, hors programme de l'examen : 11 leçons et 252 questions sur les arbres, les plantes (toxiques, comestibles, protégées), les champignons, la petite faune et les milieux. Elle compte 80 espèces avec 3 photos chacune et 33 cris et chants à reconnaître à l'oreille. On peut faire des séries Nature seule, à l'oreille, en photos, ou mêlées aux questions du permis. Sa progression est comptée à part, sans toucher aux 538 questions de l'examen.
- **Comparer après une erreur** : sur une photo ratée, la photo de l'animal choisi s'affiche à côté de la bonne ; sur un cri raté, les deux cris sont à écouter l'un après l'autre.
- **Des cris sans autres oiseaux derrière** : le grand corbeau vient d'un enregistrement de la British Library (trois « krok » graves puis une série de « kraa »), avec le fond atténué entre les cris (`nature/sons/corbeau.sh`). Pour le coucou et la tourterelle des bois, les aigus où chantaient d'autres oiseaux sont coupés (réglages dans `nature/sons/sel.json`).
- **Un thème clair ou sombre** qui suit le réglage du téléphone ou de l'ordinateur, sur le site, Android et iPhone.
- **Un geste rapide** : deux touches pour répondre, une troisième pour continuer, sans bouger le doigt.
- **Les boutons toujours sous le pouce** : en question, en correction et en leçon, « Vérifier », « Continuer », « Me tester » et « Leçon suivante » restent collés en bas de l'écran, même quand le corrigé est long ; plus besoin de défiler pour avancer. La flèche ‹ pour relire la question précédente y est aussi. `tests/reach.js` vérifie, sur trois tailles de téléphone, que le bouton est visible sans défiler pour plus de 300 questions et toutes les leçons.

## Couleurs

Chaque couleur a un rôle, le même partout (thèmes clair et sombre) :

| Rôle | Couleur | Exemples |
|---|---|---|
| Structure | vert forêt `#1d4d34`, vert action `#2c6a48` | en-tête, barre d'état, boutons |
| Marque | vert mousse `#7fae5b` | icône, démarrage, intro |
| Action et progression | orange sécurité `#ff5f0f` | série du jour, barres de progression, bandana d'Hubert |
| Récompenses | or `#f5b82e` | XP gagnés, combos, médailles, coffre |
| Réussite / erreur | vert `--ok`, rouge `--ko` | réponses, quêtes terminées |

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
tests/       Tests Playwright sur écran de téléphone, sans réseau (dont a11y.js : audit d'accessibilité axe-core)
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

Sur le site publié, les 33 sons sont regroupés dans un seul fichier (`nature/sons/snd_pack.py`) et les fichiers de questions `d-*.js` dans un seul `data-NN.js` (`publication/artbuild.py`), car une version d'artifact est limitée à 512 fichiers. Les applis Android et iPhone gardent un fichier par son et par thème.

## Avertissement

Cette appli est un outil de révision personnel. Elle ne remplace ni la formation obligatoire ni les textes officiels. En cas de doute, ce sont la réglementation en vigueur et les arrêtés de ton département qui font foi.
