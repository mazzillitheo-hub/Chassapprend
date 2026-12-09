# Chassapprend

Appli de révision du permis de chasse, façon Duolingo : séries de questions, reconnaissance des animaux sur photos (5 photos ou plus par espèce), schémas d'empreintes, lexique des mots techniques, examens blancs.

Tout fonctionne sans réseau : les photos et schémas sont préchargés (version web) ou intégrés (Android, iPhone).

## Contenu

| Dossier | Ce qu'il contient |
|---|---|
| `site/` | L'application elle-même : `index.html`, les questions (`d-*.js`), les espèces et leurs photos (`d-especes.js`, `d-especes-plus.js`, `img/`). C'est la source de tout le reste. |
| `android/` | Le projet Android (apktool) : une WebView qui charge `site/` depuis les fichiers de l'appli. `assets.py` prépare le dossier `www`, `seed.json` est la progression de départ. |
| `ios/` | Le projet Xcode (SwiftUI + WKWebView). `ios_www.py` copie le `www` d'Android avec les réglages propres à iOS. |
| `photos/` | Les scripts qui ont choisi et téléchargé les photos sur Wikimedia Commons (licences libres) et la sélection retenue (`sel.json`). |
| `tests/` | Les tests Playwright (écran de téléphone, sans réseau). |

## Construire

```sh
# Android
python3 android/assets.py                 # site/ -> android/projet/assets/www
java -jar apktool.jar b android/projet -o out/unsigned.apk
java -jar uber-apk-signer.jar -a out/unsigned.apk -o out/signed

# iPhone (après l'étape Android)
python3 ios/ios_www.py                    # puis ouvrir ios/PermisChasse/PermisChasse.xcodeproj dans Xcode
```

Les crédits de chaque photo (auteur, licence, lien) sont dans l'appli, page « Crédits photos ».
