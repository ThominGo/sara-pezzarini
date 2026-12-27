import { at, defineMigration, set } from 'sanity/migrate';

// Réponses de décembre 2026 : date des rendez-vous sur l'accueil, liens Doctolib et LinkedIn,
// EHPAD Jeanne Mauléon ajouté aux expériences de la page Parcours (texte à écrire par Sara).
// Peut être relancée sans risque : ce qui est déjà rempli n'est pas modifié.
// Lancer une fois depuis studio/ : npx sanity migration run dates-liens-ehpad --no-dry-run
const DATE = 'Prise de rendez-vous à partir de mai 2027.';
const DOCTOLIB = 'https://www.doctolib.fr/ergotherapeute/mezy-sur-seine/sara-pezzarini';
const LINKEDIN = 'https://www.linkedin.com/in/sara-pezzarini-40b4b61ab/';
const EHPAD = { _key: 'ehpad', _type: 'experience', annee: '2020', titre: 'EHPAD Jeanne Mauléon', imageParDefaut: '/images/2dcedd3025.webp' };

export default defineMigration({
  title: 'Date des rendez-vous, liens Doctolib et LinkedIn, EHPAD dans le parcours',
  documentTypes: ['settings', 'pageAccueil', 'pageParcours'],
  migrate: {
    document(doc: any) {
      if (doc._type === 'settings') {
        const socials = Array.isArray(doc.socials) ? doc.socials : [];
        const linkedin = socials.some((s: any) => s?.label?.toLowerCase().includes('linkedin'));
        return [
          ...(doc.doctolib ? [] : [at('doctolib', set(DOCTOLIB))]),
          ...(linkedin ? [] : [at('socials', set([...socials, { _key: 'linkedin', label: 'LinkedIn', url: LINKEDIN }]))]),
        ];
      }
      if (doc._type === 'pageAccueil') {
        const texte = typeof doc.hero_3 === 'string' ? doc.hero_3.trim() : '';
        return !texte || texte.includes('mai 2027') ? [] : [at('hero_3', set(`${texte} ${DATE}`))];
      }
      const liste = Array.isArray(doc.experiences) ? doc.experiences : [];
      if (!liste.length || liste.some((e: any) => /maul[ée]on/i.test(e?.titre ?? ''))) return [];
      // après la dernière expérience de 2019, avant la psychiatrie (2020)
      const i = liste.findIndex((e: any) => parseInt(e?.annee, 10) >= 2020);
      const rang = i < 0 ? liste.length : i;
      return [at('experiences', set([...liste.slice(0, rang), EHPAD, ...liste.slice(rang)]))];
    },
  },
});
