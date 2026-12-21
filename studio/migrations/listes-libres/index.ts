import { at, defineMigration, set, unset } from 'sanity/migrate';

// Mon approche : « Mes outils » et les encadrés posés sur les photos deviennent des listes libres.
// Outils : remplacés par les 4 rubriques proposées par Sara (déc. 2026).
// Encadrés « personnes » : les 4 actuels + rééducation, domicile, aides techniques (demande de Sara).
// Tarifs : les deux listes de prix deviennent des listes libres (contenus actuels repris).
// Lancer une fois depuis studio/ : npx sanity migration run listes-libres --no-dry-run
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

const T_PERSONNES: [string, string][][] = [
  [['image_text_2', "Bilan d'ergothérapie"], ['image_text_3', 'Entretien, évaluation, compte rendu écrit'], ['image_text_4', '180 €']],
  [['image_text_5', "Séance d'accompagnement au cabinet"], ['image_text_6', '1 h au cabinet'], ['image_text_7', '50 €']],
  [['image_text_8', 'Séance à domicile ou sur le lieu de vie'], ['image_text_9', '1 h dans votre environnement'], ['image_text_10', '60 €']],
  [['image_text_11', 'Séance en visio'], ['image_text_12', '1 h à distance'], ['image_text_13', '45 €']],
  [['image_text_14', 'Frais de déplacement au-delà de 15 km'], ['image_text_15', 'Tarif par kilomètre au-delà de 15 km'], ['image_text_16', '0,60 €/km']],
];
const T_ORGANISATIONS: [string, string][][] = [
  [['image_text_19', 'Vacations'], ['image_text_20', 'Une présence régulière auprès de vos équipes et des personnes accompagnées.'], ['image_text_21', 'À partir de 180 € la demi-journée.']],
  [['image_text_22', 'Projet sur mesure'], ['image_text_23', "Programme, atelier ou création d'outils, de l'analyse des besoins au bilan."], ['image_text_24', 'Sur devis.']],
  [['image_text_25', 'Sensibilisation des équipes'], ['image_text_26', "Un temps d'échange et de formation sur un thème défini ensemble."], ['image_text_27', 'À partir de 250 € la session.']],
];
function tarifs(doc: Record<string, any>) {
  const val = ([champ, defaut]: [string, string]) => {
    const v = doc[champ];
    return typeof v === 'string' && v.trim() ? v.trim() : defaut;
  };
  const liste = (rows: [string, string][][], prefixe: string) =>
    rows.map(([t, d, p], i) => ({ _key: `${prefixe}${i + 1}`, _type: 'ligneTarif', titre: val(t), detail: val(d), prix: val(p) }));
  const ops = [];
  if (!Array.isArray(doc.tarifs_personnes) || !doc.tarifs_personnes.length) ops.push(at('tarifs_personnes', set(liste(T_PERSONNES, 'p'))));
  if (!Array.isArray(doc.tarifs_organisations) || !doc.tarifs_organisations.length) ops.push(at('tarifs_organisations', set(liste(T_ORGANISATIONS, 'o'))));
  for (const [c] of [...T_PERSONNES, ...T_ORGANISATIONS].flat()) if (c in doc) ops.push(at(c, unset()));
  return ops;
}

export default defineMigration({
  title: 'Mon approche et Tarifs : listes libres',
  documentTypes: ['pageApproche', 'pageTarifs'],
  migrate: {
    document(doc) {
      if (doc._type === 'pageTarifs') return tarifs(doc);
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
