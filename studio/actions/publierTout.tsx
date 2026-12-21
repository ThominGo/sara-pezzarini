import { useEffect, useState } from 'react';
import { useClient, type DocumentActionComponent } from 'sanity';

// « Publier tout le site » : publie d'un coup tous les brouillons (toutes les pages et projets modifiés),
// au lieu de devoir cliquer sur « Publier » page par page.
const BROUILLONS = '*[_id in path("drafts.**")]';

export const PublierTout: DocumentActionComponent = (props) => {
  const client = useClient({ apiVersion: '2024-01-01' });
  const [nombre, setNombre] = useState(0);
  const [ouvert, setOuvert] = useState(false);
  const [enCours, setEnCours] = useState(false);

  // recompte à chaque modification du document ouvert
  useEffect(() => {
    let actif = true;
    client.fetch<number>(`count(${BROUILLONS})`).then((n) => actif && setNombre(n)).catch(() => {});
    return () => { actif = false; };
  }, [client, props.draft?._rev, props.published?._rev]);

  const publier = async () => {
    setEnCours(true);
    try {
      const brouillons = await client.fetch<Record<string, unknown>[]>(BROUILLONS);
      const tx = client.transaction();
      for (const { _id, _rev, _createdAt, _updatedAt, ...champs } of brouillons as any[]) {
        tx.createOrReplace({ ...champs, _id: String(_id).replace(/^drafts\./, '') });
        tx.delete(_id);
      }
      await tx.commit({ visibility: 'async' });
      setNombre(0);
    } finally {
      setEnCours(false);
      setOuvert(false);
      props.onComplete();
    }
  };

  return {
    label: enCours ? 'Publication…' : nombre ? `Publier tout le site (${nombre})` : 'Publier tout le site',
    title: nombre ? `${nombre} page(s) ou projet(s) modifié(s) en attente de publication` : 'Aucune modification en attente',
    disabled: !nombre || enCours,
    onHandle: () => setOuvert(true),
    dialog: ouvert && {
      type: 'confirm',
      tone: 'positive',
      message: `Publier toutes les modifications en attente (${nombre} page(s) ou projet(s)) ? Le site en ligne sera mis à jour dans 4 à 5 minutes.`,
      onCancel: () => setOuvert(false),
      onConfirm: publier,
    },
  };
};
