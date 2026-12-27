import { at, defineMigration, set } from 'sanity/migrate';

// Fautes corrigées, photos en double remplacées, photo de l'expérience « En libéral » et lien du site Ma boussole (décembre 2026).
// Seuls les mots cités ci-dessous changent : le reste des textes de Sara est conservé.
// Peut être relancée sans risque.
// Lancer une fois depuis studio/ : npx sanity migration run corrections-textes --no-dry-run
const CORRECTIONS: Record<string, [RegExp, string][]> = {
  commun: [
    [/^Linkedin$/, 'LinkedIn'],
    [/^Mentions Légales$/, 'Mentions légales'],
  ],
  pageAccueil: [
    [/^Rendre accessibles[ \t]*$/m, 'Rendre les lieux accessibles.'],
    [/Ateliers, programme de prévention/, 'Ateliers, programmes de prévention'],
  ],
  pageApproche: [
    [/Mon métier, vous aider/, 'Mon métier : vous aider'],
    [/C(['’])est ensemble, que nous/, 'C$1est ensemble que nous'],
    [/vos besoins votre fonctionnement/, 'vos besoins, votre fonctionnement'],
    [/Préconisation aides techniques/, 'Préconisation d’aides techniques'],
    [/Repérer avec les activités qui ont du sens et les priorités$/, 'Repérer les activités qui ont du sens et les priorités.'],
  ],
  pageContact: [
    [/une structur ou/, 'une structure ou'],
    [/^Votre Fonction$/, 'Votre fonction'],
    [/^Votre Mail$/, 'Votre mail'],
    [/^Votre Message$/, 'Votre message'],
    [/^Votre Téléphone$/, 'Votre téléphone'],
  ],
  pageTarifs: [[/aides-techniques\s+dont les VPH/, 'aides techniques, dont les VPH']],
  project: [
    [/d(['’])un hospitalisation/, 'd$1une hospitalisation'],
    [/d(['’])upgrader leur avatars/, 'd$1améliorer leur avatar'],
    [/il a été créé un répertoire cliquable/, 'un répertoire cliquable a été créé'],
    [/en formation ou en emploi avaient du mal/, 'en formation ou en emploi, avaient du mal'],
  ],
};
// Photos de Sara qui servaient sur plusieurs pages : [champ, ancienne image, nouvelle image]
const PHOTOS: Record<string, [string, string, string]> = {
  // IMG_9142 (aussi dans le bloc contact) devient IMG_9127
  pageTarifs: ['tarifs_image_1', 'image-7cc6c8ac3c9534a9e229b4b8563cbded9d87d5b5-2409x3496-jpg', 'image-655974f4667419ac0bd962aafc773e7c564862df-3484x4646-jpg'],
  // IMG_9125 (aussi dans Mon approche) devient IMG_9316
  pageParcours: ['hero_image_1', 'image-b275fab7899d75727e7357903fdd566d39c13178-3148x4566-jpg', 'image-fdf9667e8ab4e3ca9a06de01d63af38486b8b679-3456x4608-jpg'],
};
const BOUSSOLE = 'https://ma-boussole.thomas-marilleau.com/';

// Corrige les textes d'une valeur, y compris dans les listes et les objets
const corriger = (v: any, regles: [RegExp, string][]): any => {
  if (typeof v === 'string') return regles.reduce((s, [avant, apres]) => s.replace(avant, apres), v);
  if (Array.isArray(v)) return v.map((x) => corriger(x, regles));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k.startsWith('_') ? x : corriger(x, regles)]));
  return v;
};

export default defineMigration({
  title: 'Fautes corrigées, photos, « En libéral », lien Ma boussole',
  documentTypes: [...Object.keys(CORRECTIONS), 'pageParcours'],
  migrate: {
    document(doc: any) {
      const ops = [];
      const regles = CORRECTIONS[doc._type] ?? [];
      for (const [champ, valeur] of Object.entries(doc)) {
        if (champ.startsWith('_') || champ === 'slug' || champ === 'todo') continue;
        const corrige = corriger(valeur, regles);
        if (JSON.stringify(corrige) !== JSON.stringify(valeur)) ops.push(at(champ, set(corrige)));
      }
      const photo = PHOTOS[doc._type];
      if (photo && doc[photo[0]]?.asset?._ref === photo[1]) ops.push(at(photo[0], set({ _type: 'image', asset: { _type: 'reference', _ref: photo[2] } })));
      if (doc._type === 'project' && doc.slug?.current === 'site-ressources-numeriques-samsah' && !doc.lien) ops.push(at('lien', set(BOUSSOLE)));
      if (doc._type === 'pageParcours' && Array.isArray(doc.experiences)) {
        // « En libéral » affichait le même immeuble que le SAMSAH
        const experiences = doc.experiences.map((e: any) =>
          !e?.photo?.asset && e?.imageParDefaut === '/images/0bed7bf1e7.webp' && /libéral, à partir/i.test(e?.titre ?? '') ? { ...e, imageParDefaut: '/images/sara-portrait.webp' } : e);
        if (JSON.stringify(experiences) !== JSON.stringify(doc.experiences)) ops.push(at('experiences', set(experiences)));
      }
      return ops;
    },
  },
});
