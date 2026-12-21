import { at, defineMigration, set, unset } from 'sanity/migrate';

// Page Parcours : les 5 expériences (champs fixes) deviennent une liste libre « Expériences »
// où Sara ajoute, retire, réordonne ses expériences et change chaque photo.
// Les photos actuelles du site restent affichées (imageParDefaut) tant qu'aucune photo n'est choisie.
// Lancer une fois depuis studio/ : npx sanity migration run experiences-parcours --no-dry-run
const ANCIENNES = [
  { annee: ['annee_1', '2019'], titre: ['experiences_1_titre', 'Stages en SAMSAH et en cabinet libéral'], texte: ['experiences_1_texte', 'Au SAMSAH TC 40 et dans un cabinet libéral à Dax : accompagnement à domicile de personnes cérébrolésées et rééducation d’enfants en situation de handicap.'], image: '/images/2dcedd3025.webp' },
  { annee: ['annee_2', '2020'], titre: ['experiences_2_titre', 'Service de psychiatrie du GHNE'], texte: ['experiences_2_texte', 'Ateliers thérapeutiques individuels et collectifs (cuisine, courses, jardinage, jeux, arts créatifs) pour soutenir l’autonomie et le rétablissement des patients.'], image: '/images/f858df2fd5.webp' },
  { annee: ['annee_3', '2023'], titre: ['experiences_3_titre', 'SAMSAH Altitude TSA, Fondation des Amis de l’Atelier'], texte: ['experiences_3_texte', 'Accompagnement des personnes autistes dans leur projet de vie : stratégies et outils adaptés à leur fonctionnement, en lien avec les acteurs du territoire.'], image: '/images/0bed7bf1e7.webp' },
  { annee: ['annee_4', '2026'], titre: ['experiences_5_titre', 'Fondation Mallet'], texte: ['experiences_5_texte', 'Ergothérapeute en CDD de 6 mois, depuis novembre 2026.'], image: '/images/fondation-mallet.webp' },
  { annee: ['vertical_card_3', '2027'], titre: ['experiences_4_titre', 'En libéral, à partir de mai 2027'], texte: ['experiences_4_texte', 'Des accompagnements encore plus personnalisés, pour les personnes comme pour les organisations, autour de Mézy-sur-Seine.'], image: '/images/0bed7bf1e7.webp' },
];
// Anciens textes provisoires (copie de web/src/utils/content.ts) : remplacés par les textes par défaut.
const STALE = new Set<string>([
    "Ajuster les stratégies au fil des usages",
    "Ateliers, programme de prévention, outils adaptés : des projets construits au plus près des besoins.",
    "Avec elle, son entourage et les équipes, je co-construis des pistes adaptées aux besoins du quotidien, pour une inclusion concrète, au-delà du soin.",
    "Bilans, suivis, stratégies sur mesure pour soutenir l’autonomie dans les activités du quotidien.",
    "Blabla Formation + cmémoire",
    "Définir ensemble les objectifs, choisir les stratégies et les outils, puis les mettre à l’essai dans les situations du quotidien.",
    "En respectant ses choix et son rythme.",
    "Ergothérapeute en libéral, j'accompagne les personnes et les organisations vers une inclusion concrète, au-delà du soin.",
    "Explication de ton parcours",
    "Formations, conseils, co-construction pour faire évoluer ensemble les pratiques et les environnements.",
    "Les amis de l’atelier",
    "Libérale",
    "Maintenant",
    "Mes différents",
    "Mushrooms chicken personal onions thin platter spinach Chicago parmesan. Lasagna pineapple pie hand pesto deep. Thin sautéed Hawaiian meat sauce white tomatoes style. Mayo bbq pesto Aussie pie green meatball.",
    "Pour construire des pistes adaptées au terrain.",
    "Pour identifier les besoins et les obstacles.",
    "Stage",
    "Une situation, Une question ?",
    "XX €",
    "lorem ipsum",
    "projets",
    "À partir de XX € la demi-journée.",
    "À partir de XX € la session.",
    "Équipes éducatives, bibliothèques, musées et lieux culturels : je vous propose de penser l’accès aux apprentissages, aux loisirs et à la culture à partir des besoins des publics et des réalités de vos espaces."
  ]);

const A_RETIRER = ANCIENNES.flatMap((e) => [e.annee[0], e.titre[0], e.texte[0]]).concat('contenu_image_1');

export default defineMigration({
  title: 'Parcours : liste libre des expériences avec photo modifiable',
  documentTypes: ['pageParcours'],
  migrate: {
    document(doc) {
      if (Array.isArray(doc.experiences) && doc.experiences.length) return [];
      const val = ([champ, defaut]: string[]) => {
        const v = doc[champ];
        return typeof v === 'string' && v.trim() && !STALE.has(v.trim()) ? v.trim() : defaut;
      };
      const experiences = ANCIENNES.map((e, i) => ({
        _key: `xp${i + 1}`,
        _type: 'experience',
        annee: val(e.annee),
        titre: val(e.titre),
        texte: val(e.texte),
        imageParDefaut: e.image,
      }));
      return [at('experiences', set(experiences)), ...A_RETIRER.filter((c) => c in doc).map((c) => at(c, unset()))];
    },
  },
});
