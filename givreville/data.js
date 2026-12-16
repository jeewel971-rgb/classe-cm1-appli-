/* Le Mystère de Givreville — contenu du jeu (partagé par l'appli et le kit à imprimer) */
window.GV = {
  titre: 'Le Mystère de Givreville',
  sousTitre: 'Une enquête à rôles cachés pour toute la classe',

  intro: [
    'Habitants de Givreville ! Ce soir devait avoir lieu la Grande Fête de l’Hiver.',
    'Mais cette nuit, à minuit, l’Étoile de Givre a disparu du haut du beffroi de la mairie ! Sans elle : plus de neige, plus de patinoire, plus de fête… Et si personne ne la retrouve, elle fondra pour toujours.',
    'Je connais les coupables : les Farfadets du Dégel. Ces petits farceurs détestent l’hiver et rêvent d’un printemps en plein mois de décembre. Et le pire… c’est qu’ils se cachent parmi nous ! Deux maisons du village sont en réalité des Farfadets déguisés.',
    'Vous avez trois jours, pas un de plus, pour les démasquer avant que l’Étoile ne fonde. Ouvrez l’œil, posez des questions… et méfiez-vous de tout le monde !'
  ],

  regles: [
    'La classe forme 8 maisons de 3 habitants. Chaque maison a une fiche secrète : ne la montrez à personne !',
    '2 maisons sont des Farfadets du Dégel. Elles ont le droit de mentir.',
    'La nuit, tout le monde ferme les yeux. Quand le Maire appelle votre rôle, votre maison se réveille.',
    'Le jour, on lit son enveloppe, on enquête chez les autres maisons, puis on débat au Conseil.',
    'À la fin du jour, chaque maison écrit sur son ardoise le numéro de la maison qu’elle soupçonne.',
    'La maison qui a le plus de voix retourne sa carte : Farfadet ou innocente ?',
    'Personne n’est éliminé : même démasqués, on continue à jouer jusqu’au bout !'
  ],

  roles: {
    farfadet: {
      nom: 'Farfadets du Dégel', court: 'Farfadet',
      pouvoir: 'Chaque nuit, vous vous réveillez avec l’autre maison Farfadet et vous choisissez ensemble une maison à geler.',
      but: 'Au moins une des deux maisons Farfadets ne doit pas être démasquée avant la fin du jeu.'
    },
    chouette: {
      nom: 'Chouette des Neiges', court: 'Chouette des Neiges',
      pouvoir: 'Chaque nuit, vous montrez une maison du doigt. Le Maire vous répond en silence : pouce en haut, elle est innocente ; pouce en bas, c’est une maison Farfadet !',
      but: 'Démasquer les 2 maisons Farfadets et trouver où est cachée l’Étoile.'
    },
    gardien: {
      nom: 'Gardien du Feu', court: 'Gardien du Feu',
      pouvoir: 'Chaque nuit, vous montrez une maison à protéger : elle ne pourra pas être gelée. Vous pouvez vous protéger vous-mêmes, mais jamais la même maison deux nuits de suite.',
      but: 'Démasquer les 2 maisons Farfadets et trouver où est cachée l’Étoile.'
    },
    villageois: {
      nom: 'Villageois', court: 'Villageois',
      pouvoir: 'Vous n’avez pas de pouvoir la nuit : gardez bien les yeux fermés ! Votre force, ce sont vos indices et votre flair.',
      but: 'Démasquer les 2 maisons Farfadets et trouver où est cachée l’Étoile.'
    }
  },

  gel: 'Une maison gelée devient une statue de glace pendant le Conseil : pas un seul mot ! Elle peut quand même voter.',

  maisons: [
    {
      n: 1, nom: 'La Boulangerie', famille: 'Pétrin', gens: 'les Pétrin', metier: 'Boulangers',
      quartier: 'Sud', animal: 'chien', nomAnimal: 'Brioche', echarpe: 'jaune', role: 'villageois',
      perso: 'Vous parlez fort, vous riez beaucoup et vous adorez les jeux de mots sur le pain (« Ça me roule ma baguette ! »).',
      alibi: 'À minuit, nous étions au fournil pour préparer la pâte du pain, comme chaque nuit.', alibiVrai: true,
      secret: 'Hier, vous avez mangé en cachette les bonshommes en pain d’épices qui devaient décorer le grand sapin de la fête. Cette nuit, vous en avez refait en vitesse… Chut !',
      env: [
        'Minuit pile. En allant allumer le four, vous avez vu les Camomille (maison n°8) accroupis dans le jardin de la mairie, avec un panier et une petite lampe. Que faisaient-ils là en pleine nuit ?',
        'Vers minuit et quart, plusieurs silhouettes sont passées en courant devant le fournil avec un gros sac. Un chien les suivait en remuant la queue. Elles allaient vers le quartier Nord.',
        'Ce matin, en livrant le pain à la Poste (maison n°4), vous avez senti un courant d’air glacé sortir de l’arrière-boutique. Brrr… alors qu’il fait bien chaud partout ailleurs !'
      ]
    },
    {
      n: 2, nom: 'La Bibliothèque', famille: 'Grimoire', gens: 'les Grimoire', metier: 'Bibliothécaires',
      quartier: 'Nord', animal: 'tortue', nomAnimal: 'Virgule', echarpe: 'verte', role: 'chouette',
      perso: 'Vous parlez tout doucement, vous réfléchissez avant de répondre et vous citez souvent « le Grand Livre de Givreville ».',
      alibi: 'À minuit, nous lisions dans notre lit.', alibiVrai: true,
      secret: 'Vous avez emprunté sans le dire le vieux plan du beffroi de la mairie… et vous ne l’avez pas encore rendu. Si quelqu’un l’apprend, on va vous soupçonner !',
      env: [
        'Dans le Grand Livre de Givreville, vous lisez : « Les Farfadets du Dégel agissent toujours à deux maisons… et ces deux maisons habitent toujours le même quartier. »',
        'Le Grand Livre dit aussi : « Les Farfadets ne supportent pas la chaleur : jamais ils ne vivraient près d’un four ou d’une forge. »',
        'Une habitante venue emprunter un livre vous a raconté : « À la Poste, il y a un drôle de colis couvert de givre, posé juste à côté du poêle… et il ne fond pas ! »'
      ]
    },
    {
      n: 3, nom: 'La Forge', famille: 'Marteau', gens: 'les Marteau', metier: 'Forgerons',
      quartier: 'Sud', animal: 'cheval', nomAnimal: 'Enclume', echarpe: 'rouge', role: 'gardien',
      perso: 'Vous avez une grosse voix, vous tapez du poing sur la table quand vous n’êtes pas d’accord et vous êtes très fiers de votre travail.',
      alibi: 'À minuit, nous dormions… jusqu’à ce que notre cheval nous réveille.', alibiVrai: true,
      secret: 'C’est vous qui avez fabriqué la serrure de la mairie. La semaine dernière, vous avez perdu sa clé de secours ! Vous ne l’avez dit à personne et vous avez peur qu’on vous accuse.',
      env: [
        'À minuit, votre cheval Enclume a henni très fort. Par la fenêtre, vous avez vu une petite lumière tout en haut du beffroi de la mairie. Pour monter là-haut, il faut une très grande échelle !',
        'Hier après-midi, M. Timbré (maison n°4) vous a demandé de réparer une vieille clé dorée toute tordue. Elle ressemblait drôlement à la clé de secours de la mairie que vous avez perdue…',
        'Ce matin, les Bricole (maison n°6) vous ont apporté leur grande échelle pliante à réparer. Dans les charnières, vous avez trouvé des poils de chat gris.'
      ]
    },
    {
      n: 4, nom: 'La Poste', famille: 'Timbré', gens: 'les Timbré', metier: 'Facteurs',
      quartier: 'Nord', animal: 'chien', nomAnimal: 'Tampon', echarpe: 'rouge', role: 'farfadet', complice: 6,
      perso: 'Vous êtes toujours pressés, vous dites « C’est urgent ! » à tout bout de champ et vous connaissez tous les potins du village.',
      alibi: 'Nous avons trié le courrier de la fête toute la soirée, puis nous sommes allés nous coucher.', alibiVrai: false,
      verite: 'La semaine dernière, pendant votre tournée, vous avez trouvé la clé de secours de la mairie, perdue par les Marteau (maison n°3). Hier, vous l’avez fait réparer à la Forge sans dire ce que c’était. Cette nuit, à minuit moins cinq, vous avez ouvert la porte de la mairie avec cette clé. En entrant, l’écharpe rouge de M. Timbré s’est accrochée à un clou ! Pendant que vos complices, les Bricole (maison n°6), grimpaient au beffroi, vous faisiez le guet. Puis vous êtes tous repartis vers le quartier Nord avec l’Étoile dans un sac postal, suivis de votre chien Tampon.',
      env: [
        'Ruse de Farfadet : en sortant cette nuit, vous avez vu les Camomille (maison n°8) dans le jardin de la mairie. Accusez-les ! Leur chat est gris, comme celui de vos complices : parfait pour semer le doute.',
        'Danger ! Le fil de laine rouge vient de l’écharpe de M. Timbré. Les Marteau (maison n°3) ont aussi des écharpes rouges : faites porter les soupçons sur eux !',
        'Dernière ruse : faites-vous passer pour la Chouette des Neiges ! Au Conseil, annoncez : « C’est nous, la Chouette ! Cette nuit, nous avons vu que la maison n°… est Farfadet ! » Choisissez une maison innocente.'
      ]
    },
    {
      n: 5, nom: 'La Ferme', famille: 'Lainé', gens: 'les Lainé', metier: 'Bergers',
      quartier: 'Sud', animal: 'moutons', nomAnimal: 'Pompon et sa bande', echarpe: 'bleue', role: 'villageois',
      perso: 'Vous êtes très gentils mais un peu têtus et, de temps en temps… vous lâchez un petit « Bêêê » sans faire exprès.',
      alibi: 'À minuit, nous dormions, mais nos moutons nous ont réveillés.', alibiVrai: true,
      secret: 'Avant-hier, vos moutons se sont échappés et ont mangé la moitié des guirlandes en papier de la grande place. Personne ne sait que c’était eux !',
      env: [
        'À minuit, tous vos moutons se sont mis à bêler en même temps. Ils regardaient tous dans la même direction : vers le quartier Nord.',
        'Ce matin, très tôt, les Timbré (maison n°4) sont venus vous acheter de la laine ROUGE « pour réparer une écharpe déchirée ». Ils avaient l’air très pressés…',
        'Ce matin, en donnant à manger à vos moutons, vous avez retourné tout le foin de la grange : rien n’est caché dans votre ferme.'
      ]
    },
    {
      n: 6, nom: 'L’Atelier de jouets', famille: 'Bricole', gens: 'les Bricole', metier: 'Fabricants de jouets',
      quartier: 'Nord', animal: 'chat gris', nomAnimal: 'Engrenage', echarpe: 'jaune', role: 'farfadet', complice: 4,
      perso: 'Vous êtes curieux, vous avez toujours un tournevis à la main et vous adorez expliquer comment marchent les choses.',
      alibi: 'Nous avons réparé un jouet dans notre atelier toute la nuit.', alibiVrai: false,
      verite: 'À minuit moins le quart, vous êtes sortis avec votre grande échelle pliante. Vos complices, les Timbré (maison n°4), ont ouvert la porte de la mairie, et vous avez grimpé tout en haut du beffroi pour décrocher l’Étoile. Votre chat gris Engrenage vous a suivis et s’est frotté contre le rebord de la fenêtre. Dans la précipitation, M. Bricole a perdu un petit ressort doré qui était dans sa poche. Puis vous êtes tous repartis vers le quartier Nord.',
      env: [
        'Ruse de Farfadet : quelqu’un vous a peut-être vus avec votre échelle. Si on vous en parle, inventez une excuse (décorer le sapin ? réparer une guirlande ?). Et rappelez à tout le monde que les Camomille (maison n°8) ont AUSSI un chat gris !',
        'Oups ! M. Bricole a perdu un petit ressort doré en grimpant au beffroi. Si quelqu’un en parle, dites que tous les enfants du village jouent avec vos jouets mécaniques… même devant la mairie.',
        'Le temps presse ! Jouez les parfaits détectives : posez plein de questions et faites accuser une autre maison du quartier Nord, comme les Grimoire (maison n°2) ou les Chantilly (maison n°7).'
      ]
    },
    {
      n: 7, nom: 'La Pâtisserie', famille: 'Chantilly', gens: 'les Chantilly', metier: 'Pâtissiers',
      quartier: 'Nord', animal: 'lapin', nomAnimal: 'Macaron', echarpe: 'bleue', role: 'villageois',
      perso: 'Vous êtes très polis, très gourmands, et vous parlez de gâteaux dès que vous le pouvez.',
      alibi: 'À minuit, nous travaillions dans notre cuisine (mais c’est une surprise !).', alibiVrai: true,
      secret: 'Vous préparez en secret un énorme gâteau en forme d’Étoile pour la fête. Vous avez du sucre bleu plein les mains… on dirait du givre !',
      env: [
        'Vers minuit moins le quart, depuis votre cuisine, vous avez vu les Bricole (maison n°6) passer devant votre vitrine avec une grande échelle pliante.',
        'Hier soir à 22 h, le chat gris des Camomille (maison n°8) s’est glissé dans votre cuisine pour lécher la crème. Il s’est endormi près du four… et il n’en a pas bougé de toute la nuit !',
        'Ce matin, les Bricole (maison n°6) vous ont commandé un gâteau en forme de soleil « pour fêter l’arrivée du printemps ». En plein mois de décembre ? Bizarre…'
      ]
    },
    {
      n: 8, nom: 'L’Herboristerie', famille: 'Camomille', gens: 'les Camomille', metier: 'Herboristes',
      quartier: 'Sud', animal: 'chat gris', nomAnimal: 'Tilleul', echarpe: 'verte', role: 'villageois',
      perso: 'Vous êtes calmes, un peu mystérieux, et vous avez une tisane pour chaque problème.',
      alibi: 'Nous dormions.', alibiVrai: false,
      secret: 'À minuit, vous étiez dans le jardin de la mairie pour cueillir des roses des neiges, qui ne fleurissent qu’à minuit. C’est interdit ! Vous pouvez le cacher… ou l’avouer si on vous soupçonne trop.',
      env: [
        'Pendant que vous cueilliez vos roses des neiges, vous avez vu plusieurs silhouettes entrer dans la mairie. Il faisait trop noir pour voir leurs visages. Mais si vous le racontez, tout le monde saura que vous étiez dehors !',
        'Votre chat gris Tilleul n’est pas rentré de la nuit. Ce matin, il est revenu les moustaches pleines… de crème à la vanille !',
        'Ce matin, les Timbré (maison n°4) vous ont acheté une tisane « Réchauffe-tout ». Ils grelottaient et avaient le nez tout rouge, comme s’ils avaient passé la nuit dehors !'
      ]
    }
  ],

  couleurs: { jaune: '#f2c230', verte: '#3f9a5b', rouge: '#d93a3a', bleue: '#3b7fd9' },

  indices: [
    { jour: 1, titre: 'Des poils de chat',
      texte: 'Sur le rebord de la fenêtre du beffroi, le Maire a trouvé des poils de chat GRIS.',
      mj: 'Chats gris : l’Atelier (n°6) et l’Herboristerie (n°8). L’une des deux est Farfadet. C’est l’Atelier : le chat des Camomille a dormi chez les Chantilly.' },
    { jour: 2, titre: 'Un fil de laine rouge',
      texte: 'Accroché au clou de la porte de la mairie : un long fil de laine ROUGE, arraché à une écharpe.',
      mj: 'Écharpes rouges : la Forge (n°3) et la Poste (n°4). C’est la Poste : les Timbré ont acheté de la laine rouge à la Ferme ce matin.' },
    { jour: 3, titre: 'Le témoin de la nuit',
      texte: 'Le veilleur de nuit est formel : après le vol, tous les voleurs sont repartis ensemble… vers le quartier NORD.',
      mj: 'Nord : n°2, 4, 6 et 7. Avec les deux premiers indices, une seule solution : la Poste (n°4) et l’Atelier de jouets (n°6).' }
  ],

  enigmes: [
    { titre: 'Les lampions', q: 'Pour décorer la place, on a accroché 4 guirlandes de 25 lampions et 3 guirlandes de 12 lampions. Combien de lampions en tout ?', r: '136 lampions (100 + 36).' },
    { titre: 'Le code des Farfadets', q: 'A = 1, B = 2, C = 3… Déchiffrez ce mot : 7 – 9 – 22 – 18 – 5.', r: 'GIVRE.' },
    { titre: 'Le bonhomme de neige', q: 'À midi, un bonhomme de neige mesure 1 mètre. Il fond de 3 cm chaque heure. Combien mesure-t-il à 18 h ?', r: '82 cm (6 heures × 3 cm = 18 cm de moins).' },
    { titre: 'Les trois colis', q: 'Les Pétrin, les Lainé et les Grimoire ont reçu chacun un colis : un rouge, un bleu, un vert. Les Lainé ont le bleu. Les Pétrin n’ont pas le rouge. De quelle couleur est le colis des Grimoire ?', r: 'Rouge (les Pétrin ont le vert).' }
  ],

  bonus: [
    { lettre: 'A', titre: 'Le ressort doré', texte: 'Dans la neige, près de la mairie, on a retrouvé un minuscule ressort doré… le genre de pièce qu’on met dans les jouets mécaniques.' },
    { lettre: 'B', titre: 'Le chien', texte: 'Une des deux maisons Farfadets a un chien.' },
    { lettre: 'C', titre: 'La cachette', texte: 'L’Étoile de Givre est cachée dans un endroit où il y a beaucoup de papier.' },
    { lettre: 'D', titre: 'Le quartier Sud', texte: 'Le veilleur de nuit en est sûr : aucun Farfadet n’habite dans le quartier Sud.' }
  ],

  coups: [
    'Chaque indice du tableau vient d’UNE des deux maisons Farfadets. Cherchez deux maisons qui, ensemble, expliquent TOUS les indices.',
    'Regardez bien le Registre : qui a un chat gris ? Qui porte une écharpe rouge ? Qui habite au Nord ?',
    'Quelqu’un était vraiment dehors cette nuit… pour une raison qui n’a rien à voir avec l’Étoile.',
    'Une maison qui crie « C’est nous, la Chouette ! » dit-elle forcément la vérité ?',
    'Les animaux ne mentent jamais. Les habitants… parfois !'
  ],

  nuit: [
    { dire: 'La nuit tombe sur Givreville… Tous les habitants s’endorment : la tête dans les bras, les yeux bien fermés.', mj: 'Attendez le silence complet. Baissez la lumière si vous pouvez.' },
    { dire: 'Gardien du Feu, réveille-toi. Quelle maison veux-tu protéger du gel cette nuit ? Montre-la du doigt.', mj: 'Retenez la maison protégée (pas la même que la nuit d’avant).', fin: 'Gardien du Feu, rendors-toi.' },
    { dire: 'Chouette des Neiges, réveille-toi. De quelle maison veux-tu percer le secret ? Montre-la du doigt.', mj: 'Répondez en silence : pouce en haut si la maison est innocente, pouce en bas si c’est une maison Farfadet.', fin: 'Chouette des Neiges, rendors-toi.' },
    { dire: 'Farfadets du Dégel, réveillez-vous. Quelle maison voulez-vous geler cette nuit ? Mettez-vous d’accord sans un bruit et montrez-la.', mj: 'Seules les maisons Farfadets pas encore démasquées se réveillent. Si la maison choisie est protégée, personne n’est gelé.', fin: 'Farfadets du Dégel, rendormez-vous.' },
    { dire: 'Pendant ce temps, l’Étoile de Givre fond un peu plus… Le jour se lève sur Givreville. Tout le monde se réveille !', mj: 'Rallumez la lumière, puis annoncez la maison gelée.' }
  ],

  phases: [
    { id: 'reveil', titre: 'Le réveil', duree: 0, consigne: 'Le Maire annonce ce qui s’est passé cette nuit.' },
    { id: 'indice', titre: 'L’indice du jour', duree: 0, consigne: 'Le Maire révèle au tableau le nouvel indice trouvé au village.' },
    { id: 'enveloppe', titre: 'Les enveloppes', duree: 120, consigne: 'Chaque maison ouvre son enveloppe du jour et la lit à voix basse. Ne la montrez à personne !' },
    { id: 'enquete', titre: 'L’enquête', duree: 240, consigne: 'Chaque maison envoie UN messager interroger les autres maisons. Les autres habitants restent à leur table pour recevoir les visiteurs.' },
    { id: 'conseil', titre: 'Le Conseil', duree: 180, consigne: 'Chaque maison a 20 secondes : qui soupçonnez-vous, et pourquoi ? La maison gelée reste une statue de glace : pas un mot !' },
    { id: 'vote', titre: 'Le vote', duree: 60, consigne: 'Sur votre ardoise, écrivez le numéro de la maison que vous soupçonnez. 3, 2, 1… levez les ardoises !' }
  ],

  cachettes: [
    { txt: 'Dans un colis, à la Poste', vrai: true },
    { txt: 'Entre deux livres, à la Bibliothèque', vrai: false },
    { txt: 'Dans une boîte à musique, à l’Atelier de jouets', vrai: false },
    { txt: 'Sous le foin, à la Ferme', vrai: false }
  ],

  verite: [
    { h: 'La semaine dernière', t: 'Pendant sa tournée, M. Timbré, le facteur, trouve la clé de secours de la mairie, perdue par les Marteau. Il la garde… et hier, il la fait réparer à la Forge sans dire ce que c’est.' },
    { h: '23 h 45', t: 'Les Bricole sortent de l’Atelier de jouets avec leur grande échelle pliante. Les Chantilly les voient passer devant leur vitrine.' },
    { h: '23 h 55', t: 'Les Timbré ouvrent la mairie avec la clé. L’écharpe rouge de M. Timbré s’accroche au clou de la porte : voilà le fil de laine rouge !' },
    { h: 'Minuit', t: 'Les Bricole grimpent au beffroi. Leur chat gris Engrenage les suit et laisse ses poils sur le rebord de la fenêtre. Un petit ressort doré tombe d’une poche. Le cheval des Marteau hennit, les moutons des Lainé bêlent.' },
    { h: 'Au même moment', t: 'Dans le jardin de la mairie, les Camomille cueillent en cachette des roses des neiges. Suspects… mais innocents ! Leur chat Tilleul, lui, dormait chez les Chantilly.' },
    { h: '0 h 15', t: 'Tout le monde repart vers le quartier Nord avec l’Étoile dans un sac postal, suivi du chien Tampon. Les Pétrin les voient passer devant le fournil.' },
    { h: '0 h 30', t: 'L’Étoile est cachée à la Poste, dans un colis marqué : « Ne pas ouvrir avant le printemps ».' }
  ],

  secretsFin: [
    'Les Pétrin avaient mangé les bonshommes en pain d’épices du sapin.',
    'Les Grimoire n’avaient pas rendu le plan du beffroi.',
    'Les Marteau avaient perdu la clé de secours de la mairie.',
    'Les moutons des Lainé avaient dévoré les guirlandes de la place.',
    'Les Chantilly préparaient un gâteau-Étoile géant… à partager ce soir !',
    'Les Camomille cueillaient des roses des neiges interdites.'
  ],

  flocons: [
    '+1 flocon par maison Farfadet bien trouvée sur le bulletin.',
    '+1 flocon si la cachette de l’Étoile est la bonne.',
    '3 flocons : la maison reçoit le titre de Détectives d’or !',
    'Les Farfadets gagnent 3 flocons si l’une de leurs maisons n’a jamais été démasquée.'
  ]
};
