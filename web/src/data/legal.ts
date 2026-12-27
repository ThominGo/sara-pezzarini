// Textes par défaut des pages légales (maquette Figma, Maquette - v2). Modifiables dans le Studio.
export type Rubrique = { titre: string; texte: string; encadre?: string; lien?: string };
export type Legal = { titre: string; date: string; rubriques: Rubrique[] };

export const mentions: Legal = {
  "titre": "Mentions légales",
  "date": "Dernière mise à jour : 27 décembre 2026",
  "rubriques": [
    {
      "titre": "Éditeur du site",
      "texte": "Sara Pezzarini, ergothérapeute, entrepreneur individuel (EI). Début de l’activité libérale en mai 2027.\nAdresse professionnelle : en cours de domiciliation.\nSIRET : en cours d’attribution.\nN° RPPS : 10007054983\nE-mail : sarapezzarini.ergo@gmail.com\nTéléphone : 06 18 30 41 88\nTitre professionnel : ergothérapeute, diplôme d’État délivré en France. Profession régie par les articles L4331-1 et suivants du Code de la santé publique."
    },
    {
      "titre": "Directrice de la publication",
      "texte": "La directrice de la publication est Sara Pezzarini."
    },
    {
      "titre": "Hébergement",
      "texte": "Cloudflare, Inc.\n101 Townsend Street, San Francisco, CA 94107, États-Unis\nTéléphone : +1 888 993 5273\nSite : cloudflare.com"
    },
    {
      "titre": "Conception et réalisation",
      "texte": "Thomas Marilleau",
      "lien": "https://thomas-marilleau.com"
    },
    {
      "titre": "Propriété intellectuelle",
      "texte": "Les textes, outils et visuels de ce site sont protégés par le droit de la propriété intellectuelle. Toute reproduction est interdite sans autorisation préalable."
    },
    {
      "titre": "Crédits",
      "texte": "Photos : Timur Shakerzianov, Age Cymru, Sable Flow, Ante Hamersmit, Aleksandra Sapozhnikova, Raj Tuladhar, Vitaly Gariev et Christina (wocintechchat.com), via Unsplash. Autres crédits à venir.\nPolice Luciole (réglage d’accessibilité) : © Laurent Bourcellier et Jonathan Perez, licence Creative Commons Attribution 4.0.\nPolice OpenDyslexic (réglage d’accessibilité) : © Abbie Gonzalez, licence SIL Open Font License 1.1."
    }
  ]
};

export const confidentialite: Legal = {
  "titre": "Politique de confidentialité",
  "date": "Dernière mise à jour : 27 décembre 2026",
  "rubriques": [
    {
      "titre": "Responsable du traitement",
      "texte": "Sara Pezzarini, ergothérapeute D.E., est responsable du traitement des données transmises via le formulaire de contact."
    },
    {
      "titre": "Données collectées",
      "texte": "Le formulaire de contact recueille les données suivantes : nom, organisation, fonction, e-mail, téléphone, besoin et message.",
      "encadre": "Merci de ne pas transmettre d'informations médicales via le formulaire. Nous les aborderons ensemble lors d'un échange."
    },
    {
      "titre": "Finalité",
      "texte": "Les données sont utilisées uniquement pour répondre à votre demande. Elles ne sont pas utilisées à des fins de prospection."
    },
    {
      "titre": "Base légale",
      "texte": "Le traitement de vos données repose sur votre consentement."
    },
    {
      "titre": "Durée de conservation",
      "texte": "Vos données sont conservées pendant 3 ans après le dernier contact."
    },
    {
      "titre": "Destinataires",
      "texte": "Les données recueillies sont destinées uniquement à Sara Pezzarini. Le formulaire est acheminé vers sa messagerie par le service Web3Forms. Ces données ne font l’objet d’aucune revente."
    },
    {
      "titre": "Vos droits",
      "texte": "Vous disposez de droits d’accès, de rectification, de suppression et d’opposition concernant vos données. Pour les exercer, écrivez à sarapezzarini.ergo@gmail.com.\n\nVous pouvez également adresser une réclamation à la Commission nationale de l’informatique et des libertés (CNIL)."
    },
    {
      "titre": "Cookies",
      "texte": "Ce site ne dépose aucun cookie publicitaire ni de suivi. La fréquentation est mesurée avec Cloudflare Web Analytics, un outil qui n’utilise pas de cookies.\n\nVos réglages d’accessibilité et le brouillon du formulaire de contact sont enregistrés uniquement dans votre navigateur. Vous pouvez les effacer à tout moment en supprimant les données du site."
    }
  ]
};
