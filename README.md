# Chassapprend

Appli de révision de l'examen du permis de chasser, à la manière de Duolingo : une leçon courte, des questions, et les erreurs qui reviennent jusqu'à ce qu'elles soient acquises.

Elle fonctionne entièrement sans réseau, sur le web, sur Android et sur iPhone.

<p>
  <img src="docs/accueil.jpg" width="200" alt="Accueil : thèmes, XP, série de jours">
  <img src="docs/question.jpg" width="200" alt="Question de reconnaissance : quel est ce canard ?">
  <img src="docs/lecon-photos.jpg" width="200" alt="Leçon : fiches avec plusieurs photos par animal">
  <img src="docs/lexique.jpg" width="200" alt="Mots à connaître expliqués pendant la série">
</p>

## Ce que fait l'appli

- **Le programme officiel** : 5 thèmes, 27 leçons et 419 questions. Les thèmes sont Sécurité, Armes & munitions, Lois & règlements, Faune & habitats et La chasse.
- **Des séries de 10 questions** qui mélangent erreurs, révisions du jour et nouvelles questions. Une question ratée revient à la fin de la série, puis les jours suivants.
- **Des examens blancs** comme le vrai : 10 questions, dont une éliminatoire.
- **La reconnaissance des animaux** sur 47 espèces, avec au moins 5 photos différentes par animal. L'appli en tire une au hasard à chaque série, pour apprendre à reconnaître l'animal et pas une photo. On y trouve aussi le sexe et l'âge (brocard, chevrette, faisane, marcassin…) et le statut de chaque espèce : chassable, protégée ou ESOD.
- **Des schémas d'empreintes** à l'échelle pour 18 animaux.
- **Un lexique** de 167 mots techniques (banc national d'épreuve, souille, boutis, ACCA…). Ils sont expliqués directement dans les corrigés.
- **Une progression** avec XP, jours de série, objectif du jour et questions maîtrisées. Elle est enregistrée sur l'appareil, et la remise à zéro demande une double confirmation.
- **La synchronisation entre appareils** : bouton « Synchroniser » en bas de l'accueil. On copie un code sur un appareil (site, Android ou iPhone) et on le colle sur l'autre. Les deux progressions sont fusionnées sans rien perdre : pour chaque question, la réponse la plus récente compte.
- **Un geste rapide** : deux touches pour répondre, une troisième pour continuer, sans bouger le doigt.

## Installer

| Appareil | Comment |
|---|---|
| **Android** | Télécharger l'APK de la dernière version et l'ouvrir sur le téléphone (autoriser l'installation d'applis inconnues). Une nouvelle version s'installe par-dessus l'ancienne sans perdre la progression. |
| **iPhone** | Ouvrir `ios/PermisChasse/PermisChasse.xcodeproj` dans Xcode et lancer sur l'iPhone branché. Le pas à pas est dans [`ios/PermisChasse/LISEZMOI.txt`](ios/PermisChasse/LISEZMOI.txt). Avec un compte Apple gratuit, l'appli doit être réinstallée tous les 7 jours. |
| **Navigateur** | Ouvrir `site/index.html` depuis un petit serveur local, par exemple `python3 -m http.server` dans `site/`. Au premier lancement, les photos sont mises en cache, puis tout marche hors ligne. |

## Organisation du dépôt

```
site/        L'appli : index.html, questions (d-*.js), espèces et photos (d-especes*.js, img/)
android/     Projet Android (apktool) : WebView qui charge site/ depuis les fichiers de l'appli
ios/         Projet Xcode (SwiftUI + WKWebView), même principe
photos/      Scripts de sélection et de téléchargement des photos (Wikimedia Commons)
tests/       Tests Playwright sur écran de téléphone, sans réseau
docs/        Captures d'écran de ce README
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

Les 236 photos viennent de [Wikimedia Commons](https://commons.wikimedia.org), sous licences libres (CC BY, CC BY-SA, CC0 ou domaine public). Les schémas d'empreintes ont été dessinés pour l'appli.

L'auteur, la licence et le lien de chaque photo sont dans l'appli, page « Crédits photos », et dans `site/d-especes.js` et `site/d-especes-plus.js`.

## Avertissement

Cette appli est un outil de révision personnel. Elle ne remplace ni la formation obligatoire ni les textes officiels. En cas de doute, ce sont la réglementation en vigueur et les arrêtés de ton département qui font foi.
