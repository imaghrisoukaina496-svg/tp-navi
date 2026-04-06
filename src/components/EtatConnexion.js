import { useState } from 'react';

function EtatConnexion() {
  const [estConnecte, setEstConnecte] = useState(false);

  return (
    <div className="connexion-box">
      <p className={estConnecte ? 'success' : 'danger'}>
        {estConnecte ? 'Utilisateur connecté' : 'Utilisateur non connecté'}
      </p>

      <button
        className="btn"
        onClick={() => setEstConnecte(!estConnecte)}
      >
        {estConnecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}

export default EtatConnexion;