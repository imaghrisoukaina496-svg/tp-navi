function ListeTaches() {
  const taches = [
    { id: 1, titre: 'Découvrir React Router' },
    { id: 2, titre: 'Créer une interface agréable' },
    { id: 3, titre: 'Tester chaque composant' }
  ];

  return (
    <div className="bloc">
      <h3>Tâches à faire</h3>
      <ul className="custom-list">
        {taches.map((element) => (
          <li key={element.id}>{element.titre}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListeTaches;