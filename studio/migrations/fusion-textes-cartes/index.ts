import { at, defineMigration, set, unset } from 'sanity/migrate';

// Accueil, cartes « Avec qui je travaille » : les deux lignes de texte de chaque carte
// sont réunies dans un seul champ (la 2e ligne passe à la ligne dans le 1er champ).
// Lancer une fois depuis studio/ : npx sanity migration run fusion-textes-cartes --no-dry-run
const PAIRES: [string, string][] = [
  ['cartes_4', 'cartes_5'],
  ['cartes_7', 'cartes_8'],
  ['cartes_10', 'cartes_11'],
  ['cartes_13', 'cartes_14'],
];

const texte = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export default defineMigration({
  title: 'Accueil : un seul bloc de texte par carte « Avec qui je travaille »',
  documentTypes: ['pageAccueil'],
  migrate: {
    document(doc) {
      const ops = [];
      for (const [champ, ancien] of PAIRES) {
        if (!(ancien in doc)) continue;
        const lignes = [texte(doc[champ]), texte(doc[ancien])].filter(Boolean);
        ops.push(at(champ, set(lignes.join('\n'))));
        ops.push(at(ancien, unset()));
      }
      return ops;
    },
  },
});
