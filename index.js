const taches = [
  { id: 1, titre: 'Installer Node.js', faite: true },
  { id: 2, titre: 'Installer Docker', faite: true },
  { id: 3, titre: 'Créer le projet ma-todo', faite: false },
];

function afficher(liste) {
  console.log('Ma liste de tâches\n');
  for (const { id, titre, faite } of liste) {
    console.log(`${id}. [${faite ? 'x' : ' '}] ${titre}`);
  }
  const restantes = liste.filter((tache) => !tache.faite).length;
  console.log(`\nTâches restantes : ${restantes} sur ${liste.length}`);
}

afficher(taches);
