// Les 31 candidates à l'élection de Miss France 2027 (samedi 12 décembre 2026, TF1).
// Sources : Wikipédia « Miss France 2027 » (noms, âges, villes),
// photos officielles publiées par Ozap (liens, non copiées).
const P = 'https://static1.ozap.com/uploads/';

export const CANDIDATES = [
  { id: 'alsace', region: 'Alsace', name: 'Chiara Blazevic', age: 24, city: 'Rantzwiller', photo: P + '19/5a/f3/f5/c3b21f550937af2e-580x0-1.jpg' },
  { id: 'aquitaine', region: 'Aquitaine', name: 'Solène Videau', age: 22, city: 'Mérignac', photo: P + 'a2/7c/0e/bd/90b93464967226b7-580x0-1.jpg' },
  { id: 'auvergne', region: 'Auvergne', name: 'Lina Berthelier', age: 24, city: 'Commentry', photo: P + '2e/e2/4b/d5/88bb7f34890e141e-580x0-1.jpg' },
  { id: 'bourgogne', region: 'Bourgogne', name: 'Ilona Perrot', age: 23, city: 'La Fermeté', photo: P + '44/5f/3f/44/4f67826e9cfdf1ec-580x0-1.jpg' },
  { id: 'bretagne', region: 'Bretagne', name: 'Margot Ferré-Bernard', age: 20, city: 'Guipavas', photo: P + '3e/b2/ad/94/35f318a75e188660-580x0-1.jpg' },
  { id: 'centre', region: 'Centre-Val de Loire', name: 'Justine Bourrelier', age: 25, city: 'Dammarie', photo: P + '1e/24/cf/ac/a6ff93b3af223f7d-580x0-1.jpg' },
  { id: 'champagne', region: 'Champagne-Ardenne', name: 'Céline Leduc', age: 23, city: 'Tagnon', photo: P + '3d/6a/db/9e/e886986d06648e74-580x0-1.jpg' },
  { id: 'corse', region: 'Corse', name: 'Satine Nomary', age: 19, city: 'Porticcio', photo: P + '45/6b/c4/80/a7cba1af34ca7773-580x0-1.jpg' },
  { id: 'cotedazur', region: "Côte d'Azur", name: 'May Haoues', age: 19, city: 'Cagnes-sur-Mer', photo: P + 'f4/da/54/bb/91ff715c258dc9f0-580x0-1.jpg' },
  { id: 'franchecomte', region: 'Franche-Comté', name: 'Emma Ninot', age: 21, city: 'Laire', photo: P + '11/fe/94/48/69616014e16647f7-580x0-1.jpg' },
  { id: 'guadeloupe', region: 'Guadeloupe', name: 'Julia Désirée', age: 20, city: 'Les Abymes', photo: P + '21/fd/a1/29/830d325ab8207d14-580x0-1.jpg' },
  { id: 'guyane', region: 'Guyane', name: 'Sandra Justine', age: 23, city: 'Kourou', photo: P + 'ed/ac/05/a2/3731b2d2d76a5624-580x0-1.jpg' },
  { id: 'iledefrance', region: 'Île-de-France', name: 'Camilla Alash', age: 23, city: 'Clichy', photo: P + 'e1/0a/e5/a2/148159533ba81607-580x0-1.jpg' },
  { id: 'languedoc', region: 'Languedoc', name: 'Candice Gauch', age: 29, city: 'Mende', photo: P + 'a6/5b/18/38/020891f8dc48d210-580x0-1.jpg' },
  { id: 'limousin', region: 'Limousin', name: 'Élise Escuriol', age: 22, city: 'Brive-la-Gaillarde', photo: P + '5d/75/27/2a/e9bf4929fda0e9ca-580x0-1.jpg' },
  { id: 'lorraine', region: 'Lorraine', name: 'Léane Froment', age: 21, city: 'Gondreville', photo: P + '8e/36/b0/3e/ee48a3e39f603f7f-580x0-1.jpg' },
  { id: 'martinique', region: 'Martinique', name: 'Maureen Lucea-Merlin', age: 24, city: 'Fort-de-France', photo: P + '02/0b/9d/f7/53d1e540cc0be690-580x0-1.jpg' },
  { id: 'mayotte', region: 'Mayotte', name: 'Emma Saïd Issouf', age: 24, city: 'Mamoudzou', photo: P + '18/8e/35/d4/090d77fefa1df2cf-580x0-1.jpg' },
  { id: 'midipyrenees', region: 'Midi-Pyrénées', name: 'Carla Rachail', age: 23, city: 'Toulouse', photo: P + '15/4d/fb/7a/da8e32cdb8b5df7e-580x0-1.jpg' },
  { id: 'nordpasdecalais', region: 'Nord-Pas-de-Calais', name: 'Shana Mendes', age: 18, city: 'Hem', photo: P + '43/10/6d/31/5a8dbdd8c8260cf2-580x0-1.jpg' },
  { id: 'normandie', region: 'Normandie', name: 'Pauline Gourlez', age: 21, city: 'Giberville', photo: P + '63/7c/fe/41/8de70451cdef8781-580x0-1.jpg' },
  { id: 'nouvellecaledonie', region: 'Nouvelle-Calédonie', name: 'Lana Prost', age: 17, city: 'Le Mont-Dore', photo: P + '79/84/0f/82/186d37d7aa918ae5-580x0-1.jpg' },
  { id: 'paysdelaloire', region: 'Pays de la Loire', name: 'Maëlle Hamon', age: 23, city: 'Nantes', photo: P + '05/6f/5e/f6/0209edfa5169039c-580x0-1.jpg' },
  { id: 'picardie', region: 'Picardie', name: 'Marie Villez', age: 26, city: 'Amiens', photo: P + 'e0/7c/e3/9e/b65769bf47c45379-580x0-1.jpg' },
  { id: 'poitoucharentes', region: 'Poitou-Charentes', name: 'Mandy Goudal', age: 38, city: 'Saintes', photo: P + '87/73/c7/c5/1db04e40cbb56c98-580x0-1.jpg' },
  { id: 'provence', region: 'Provence', name: 'Ophélie Vitalbo', age: 27, city: 'Velleron', photo: P + 'e9/5f/26/98/d10394f8dff1682b-580x0-1.jpg' },
  { id: 'reunion', region: 'Réunion', name: 'Laëtitia Roguet', age: 20, city: 'Sainte-Anne', photo: P + 'c6/eb/6a/15/cc98bb24e085c3ef-580x0-1.jpg' },
  { id: 'rhonealpes', region: 'Rhône-Alpes', name: 'Julia Grid-Costantino', age: 23, city: 'Lyon', photo: P + '42/b0/db/c1/769b1fee0f4d17b7-580x0-1.jpg' },
  { id: 'roussillon', region: 'Roussillon', name: 'Juliette Gauthier', age: 22, city: 'Le Boulou', photo: P + 'aa/dc/d6/0f/c140337b82c64bb8-580x0-1.jpg' },
  { id: 'saintmartin', region: 'Saint-Martin et Saint-Barthélemy', name: 'Naïla Parotte', age: 22, city: 'Saint-Martin', photo: P + 'f8/3a/b0/8b/27ac9d143987e82a-580x0-1.jpg' },
  { id: 'tahiti', region: 'Tahiti', name: 'Leia Diard', age: 22, city: 'Papeete', photo: P + '12/57/7e/e2/1116c0bf2fc2ceb7-580x0-1.jpg' },
];

export const BY_ID = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));
