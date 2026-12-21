import { at, defineMigration, set, unset } from 'sanity/migrate';

// Mon approche : « Mes outils » et les encadrés posés sur les photos deviennent des listes libres.
// Outils : remplacés par les 4 rubriques proposées par Sara (déc. 2026).
// Encadrés « personnes » : les 4 actuels + rééducation, domicile, aides techniques (demande de Sara).
// Lancer une fois depuis studio/ : npx sanity migration run approche-listes --no-dry-run
const OUTILS = [
  { titre: 'Entretiens', texte: 'Avec différents outils : entretien motivationnel, MCRO, ELADEB, CAA…' },
  { titre: 'Bilans', texte: 'Évaluer les capacités motrices, cognitives, sensorielles et l’autonomie, avec des tests adaptés à l’âge et à la situation.' },
  { titre: 'Analyse de l’activité et de l’environnement', texte: 'Repérer ce qui facilite ou freine la participation.' },
  { titre: 'Moyens d’action', texte: 'Activités signifiantes, rééducation, stratégies, supports visuels, aides techniques et aménagements.' },
];
const PERSONNES: [string, string][] = [
  ['image_text_3', 'Bilans et compréhension des besoins'],
  ['image_text_4', 'Suivis et stratégies sur mesure'],
  ['image_text_5', 'Outils pour l’autonomie au quotidien'],
  ['image_text_6', 'Accompagnement avec l’entourage'],
];
const PERSONNES_AJOUTS = ['Rééducation et réadaptation', 'Aménagement du domicile', 'Préconisation d’aides techniques et de fauteuil roulant'];
const ORGANISATIONS: [string, string][] = [
  ['image_text_7', 'Ateliers et programmes de prévention'],
  ['image_text_8', 'Sensibilisation et formation des équipes'],
  ['image_text_9', 'Conseils pour adapter les environnements'],
  ['image_text_10', 'Co-construction de projets et d’outils inclusifs'],
];
const ANCIENS = [...PERSONNES, ...ORGANISATIONS].map(([c]) => c).concat(Array.from({ length: 8 }, (_, i) => `points_${i + 3}`));

export default defineMigration({
  title: 'Mon approche : outils et encadrés en listes libres',
  documentTypes: ['pageApproche'],
  migrate: {
    document(doc) {
      const val = ([champ, defaut]: [string, string]) => {
        const v = doc[champ];
        return typeof v === 'string' && v.trim() ? v.trim() : defaut;
      };
      const ops = [];
      if (!Array.isArray(doc.outils) || !doc.outils.length)
        ops.push(at('outils', set(OUTILS.map((o, i) => ({ _key: `outil${i + 1}`, _type: 'outil', ...o })))));
      if (!Array.isArray(doc.encadres_personnes) || !doc.encadres_personnes.length)
        ops.push(at('encadres_personnes', set([...PERSONNES.map(val), ...PERSONNES_AJOUTS])));
      if (!Array.isArray(doc.encadres_organisations) || !doc.encadres_organisations.length)
        ops.push(at('encadres_organisations', set(ORGANISATIONS.map(val))));
      for (const c of ANCIENS) if (c in doc) ops.push(at(c, unset()));
      return ops;
    },
  },
});
