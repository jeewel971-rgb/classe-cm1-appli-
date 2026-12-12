# Miss France 2027 en famille

Une appli web pour jouer en famille pendant l'élection de **Miss France 2027**
(samedi 12 décembre 2026, 21h10 sur TF1). Chacun l'utilise sur son téléphone.

1. **Inscription** : chacun ouvre le lien et tape son prénom.
2. **Pronos** : chacun choisit **15 miss** pour la demi-finale parmi les 31 candidates (photo, région, âge),
   puis classe son **top 5** (Miss France et 4 dauphines).
3. **En direct** : à chaque annonce, l'appli se met à jour sur tous les téléphones. Les miss éliminées
   passent en gris et on voit qui les avait choisies.
4. **Classement en direct** : les points tombent au fil des annonces.
5. **Couronnement** : podium de la famille.

Les pronos se **verrouillent automatiquement** dès que la première demi-finaliste est saisie dans la régie.
Avant ce moment, les pronos des autres restent secrets. On voit seulement qui a terminé.

## Barème

| Ce que tu as trouvé | Points |
|---|---|
| Chaque miss de tes 15 choix qualifiée parmi les 12 demi-finalistes | +1 |
| Chaque miss de ton top 5 qui est finaliste | +3 |
| Miss France | +10 |
| Chaque dauphine à la bonne place exacte | +2 |

Le maximum est de 45 points. Le barème se modifie dans `config.js`.

---

## Mise en route (à faire une fois, environ 15 minutes)

L'appli a besoin d'une petite base de données en ligne, **Firebase** (gratuit, avec un compte Google).
Elle permet à tous les téléphones de partager les mêmes données. Sans elle, l'appli tourne en
**mode démo** : tout reste sur un seul appareil.

### 1. Créer la base Firebase

1. Va sur <https://console.firebase.google.com> et connecte-toi avec ton compte Google.
2. **Créer un projet**, par exemple `miss-france-famille`. Tu peux désactiver Google Analytics.
3. Dans le menu de gauche : **Créer** (Build), puis **Realtime Database**, puis **Créer une base de données**.
   - Emplacement : **Belgique (europe-west1)**.
   - Mode : **mode verrouillé**, puis **Activer**.
4. Ouvre l'onglet **Règles**, remplace tout par ce texte, puis clique sur **Publier** :

   ```json
   {
     "rules": {
       "mf2027": { ".read": true, ".write": true }
     }
   }
   ```

5. Reviens à l'accueil du projet (roue dentée, puis **Paramètres du projet**). Dans **Vos applications**,
   clique sur l'icône **Web `</>`**, donne un nom et **Enregistre**.
6. Firebase affiche un bloc `const firebaseConfig = { ... }`. Copie ce bloc.
   Vérifie qu'il contient une ligne `databaseURL`. Sinon, ajoute l'adresse affichée en haut de la page
   Realtime Database (elle se termine par `firebasedatabase.app`).

### 2. Mettre la configuration dans l'appli

Ouvre `config.js` et remplace `export const FIREBASE_CONFIG = null;` par ta configuration :

```js
export const FIREBASE_CONFIG = {
  apiKey: "…",
  authDomain: "…",
  databaseURL: "https://…firebasedatabase.app",
  projectId: "…",
  storageBucket: "…",
  messagingSenderId: "…",
  appId: "…",
};
```

Tu peux aussi envoyer le bloc à Claude dans la conversation, qui fera la modification.
Cette configuration n'est pas un mot de passe : elle est faite pour être visible dans une page web.

### 3. Mettre l'appli en ligne

**Option A : GitHub Pages** (gratuit, adresse fixe)

GitHub Pages ne fonctionne gratuitement que pour un dépôt **public**.

1. Sur GitHub, ouvre le dépôt, puis **Settings**, puis **General**. Tout en bas (Danger Zone), choisis
   **Change visibility**, puis **Public**.
2. **Settings**, puis **Pages**. Dans **Source**, choisis **Deploy from a branch**.
   Prends la branche `claude/gifted-bell-ryxto4` (ou `main` après la fusion), dossier `/ (root)`, puis **Save**.
3. Une à deux minutes plus tard, l'appli est disponible à l'adresse
   `https://jeewel971-rgb.github.io/classe-cm1-appli-/`.

**Option B : Netlify Drop** (glisser-déposer)

1. Sur GitHub : **Code**, puis **Download ZIP**, puis dézippe le dossier.
2. Va sur <https://app.netlify.com/drop> et glisse le dossier dans la page.
   Un compte gratuit permet de garder le site en ligne.

### 4. Tester avant samedi

1. Ouvre le lien sur deux téléphones et inscris deux joueurs de test.
2. Dans **Classement**, ouvre **Espace régie** et crée ton code (garde-le pour toi).
3. Saisis quelques résultats pour voir les points bouger.
4. Dans la régie, clique sur **Effacer tous les résultats**, puis **Supprimer** les joueurs de test.
   Les pronos se déverrouillent dès que les résultats sont effacés.

Ensuite, envoie le lien à la famille (par exemple sur WhatsApp). Sur iPhone, le bouton Partager
puis **Sur l'écran d'accueil** ajoute l'appli comme une vraie appli.

---

## Le soir de l'élection : la régie

Une seule personne tient la régie, avec le code. Elle a un onglet **Régie** en plus des autres.

1. **Demi-finalistes** : touche chaque miss au moment où Jean-Pierre Foucault l'appelle.
   La première touche verrouille tous les pronos. Une deuxième touche annule une erreur.
   Après la 12e, touche **Valider les 12** : les 19 autres sont éliminées.
2. **Finalistes** : même chose avec les 5 finalistes, puis **Valider les 5 finalistes**.
3. **Verdict** : l'appli demande dans l'ordre la 4e, la 3e, la 2e puis la 1re dauphine, et enfin Miss France.
   Le bouton **Annuler la dernière annonce** corrige une erreur.
4. Le podium de la famille s'affiche sur tous les téléphones.

Si le format de l'émission change (par exemple un nombre de demi-finalistes différent),
il se règle dans `config.js` (`NB_DEMI` : demi-finalistes de l'émission, `NB_CHOIX` : miss choisies par joueur, `NB_FINAL`).

## Après la soirée

Supprime la base dans la console Firebase, ou passe les règles à `".write": false`.
Tant qu'elles sont ouvertes, toute personne qui a le lien peut écrire dans la base.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css` | La page et son style |
| `app.js` | L'appli : écrans, points, régie |
| `store.js` | La connexion à Firebase, ou le mode démo local |
| `data.js` | Les 31 candidates (source : Wikipédia), avec un lien vers leur photo officielle (Ozap) |
| `config.js` | Configuration Firebase, format de l'émission, barème |

Les photos ne sont pas copiées dans le dépôt : l'appli affiche les photos officielles depuis le site
qui les publie. Si une photo ne charge pas, les initiales de la candidate s'affichent à la place.
