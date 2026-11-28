# Calendrier de l'Avent de la classe (CM1)

Un sapin de 12 cases, une par jour de classe, du **lundi 30 novembre** au **vendredi 18 décembre 2026** (semaine de 4 jours : lundi, mardi, jeudi, vendredi). La dernière case, l'étoile au sommet, est celle du dernier jour avant les vacances.

## Lancer l'application

Tout tient dans un seul fichier : **`index.html`**.

- **Sur l'ordinateur de la classe ou le TNI** : copiez `index.html` (sur une clé USB par exemple) et double-cliquez dessus. Il s'ouvre dans le navigateur (Chrome, Edge ou Firefox) et fonctionne même sans Internet. Sans connexion, seules les polices changent un peu.
- Le bouton **⛶** passe en plein écran pour le TNI.

⚠️ Ouvrez toujours le **même fichier, sur le même ordinateur et dans le même navigateur** : c'est là que l'application retient les cases déjà ouvertes, la liste des élèves et les tirages.

## En classe

- On clique sur la case du jour : elle se retourne, le jingle de Noël joue et le défi s'affiche en grand.
- Les dates sont placées dans le désordre sur le sapin, comme dans un vrai calendrier de l'Avent.
- **Une case future est bloquée** : elle tremble et affiche « Patience ! Cette case s'ouvrira le… ».
- Les cases des jours passés restent ouvrables, par exemple après une absence.
- Une case déjà ouverte peut être recliquée pour relire le défi.
- **Défis « à préparer »** (chaussettes, accessoire, blague, tenue de fête) : le défi indique pour quel jour il faut le faire, et un **rappel** s'affiche en haut de l'écran ce jour-là.
- **🎲 en haut à droite** : tire un prénom au sort, sans retirer les prénoms déjà sortis.
- **🔊 / 🔇** : coupe ou remet le son.

## Espace maîtresse (bouton ⚙️)

**Code par défaut : `1225`** (vous pouvez le changer dans les réglages).

- **Liste des élèves** : saisissez un prénom par ligne. Elle sert aux tirages au sort. La liste reste uniquement dans le navigateur de l'ordinateur : rien n'est envoyé sur Internet.
- **Mode aperçu** : tant que l'espace maîtresse est ouvert, toutes les cases s'ouvrent pour découvrir les défis à l'avance. **Rien n'est enregistré**, et tout redevient normal quand vous cliquez sur « Quitter ».
- **Modifier un défi** : ouvrez la case, puis cliquez sur « ✏️ Modifier ce défi ». Vous pouvez changer l'emoji, le titre, le texte, le jour où il faut le faire, le rappel et le tirage au sort.
- **Remise à zéro** : refermer toutes les cases, effacer les tirages ou rétablir les défis d'origine.

Code oublié ? Ajoutez `#code-oublie` à la fin de l'adresse du fichier dans le navigateur, puis appuyez sur Entrée : le code redevient `1225`.

## Tirage au sort « un camarade pour chacun »

Il sert pour les défis « Le compliment surprise » et « L'ange gardien secret ».

1. Touchez le prénom des élèves absents pour les retirer du tirage.
2. Cliquez sur « Lancer le tirage ».
3. Chaque élève vient toucher son prénom pour découvrir le camarade qu'il a tiré. Pour l'ange gardien, le nom se recache tout seul au bout de 5 secondes.

Personne ne se tire soi-même, et **chaque élève est tiré exactement une fois** : personne n'est oublié. Le tirage est gardé en mémoire, ce qui permet de retrouver le soir qui avait tiré qui.

## Les 12 défis

| Jour | Défi | Quand ? |
|---|---|---|
| Lun. 30 nov. | 🌟 Le bonjour en or | le jour même |
| Mar. 1er déc. | 💌 Le compliment surprise (tirage) | le jour même |
| Jeu. 3 déc. | 🧦 Les chaussettes dépareillées | vendredi 4 |
| Ven. 4 déc. | 📸 Mon meilleur souvenir | le jour même |
| Lun. 7 déc. | 👼 L'ange gardien secret (tirage) | le jour même |
| Mar. 8 déc. | 🎅 L'accessoire de Noël | jeudi 10 |
| Jeu. 10 déc. | 🍎 Une surprise pour la maîtresse | le jour même |
| Ven. 11 déc. | 😂 La blague de Noël | lundi 14 |
| Lun. 14 déc. | 💐 Merci les grands ! (cartes pour les adultes de l'école) | le jour même |
| Mar. 15 déc. | 🤝 Personne tout seul ! (jouer avec quelqu'un de nouveau à la récré) | le jour même |
| Jeu. 17 déc. | 🎉 Sur notre 31 ! (tenue de fête) | vendredi 18 |
| Ven. 18 déc. ⭐ | 💫 La chaîne des compliments | le jour même |

Pour modifier les défis directement dans le fichier, éditez le tableau `DEFIS` au début du script, dans `index.html`.

## Pour tester avant le 30 novembre

Ajoutez `?date=2026-12-10` à la fin de l'adresse du fichier pour simuler une autre date.
