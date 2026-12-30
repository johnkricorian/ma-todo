import { fileURLToPath } from 'node:url';

const taches = [
  { id: 1, titre: 'Installer Node.js', faite: true },
  { id: 2, titre: 'Installer Docker', faite: true },
  { id: 3, titre: 'Créer le projet ma-todo', faite: false },
];

// Retourne une nouvelle liste sans la tâche `id`, sans modifier l'originale.
export function supprimer(liste, id) {
  return liste.filter((tache) => tache.id !== id);
}

export function afficher(liste) {
  console.log('Ma liste de tâches\n');
  for (const { id, titre, faite } of liste) {
    console.log(`${id}. [${faite ? 'x' : ' '}] ${titre}`);
  }
  const restantes = liste.filter((tache) => !tache.faite).length;
  console.log(`\nTâches restantes : ${restantes} sur ${liste.length}`);
}

// N'affiche la liste que si le fichier est lancé directement, pas importé.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  afficher(taches);
}
