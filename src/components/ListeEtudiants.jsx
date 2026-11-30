import { useState } from "react";

function ListeEtudiants({ etudiants, supprimerEtudiant, allerVersAjout }) {
  const [recherche, setRecherche] = useState("");
  const [filiereChoisie, setFiliereChoisie] = useState("Toutes");

  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const terme = recherche.trim().toLowerCase();
    const correspondNom =
      etudiant.nom.toLowerCase().includes(terme) ||
      etudiant.prenom.toLowerCase().includes(terme);
    const correspondFiliere =
      filiereChoisie === "Toutes" || etudiant.filiere === filiereChoisie;
    return correspondNom && correspondFiliere;
  });

  return (
    <div className="panel">
      <div className="toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher par nom ou prénom..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        <div className="toolbar-right">
          <select
            className="select-filter"
            value={filiereChoisie}
            onChange={(e) => setFiliereChoisie(e.target.value)}
            aria-label="Filtrer par filière"
          >
            <option value="Toutes">Filière : Toutes</option>
            <option value="DAI">Filière : DAI</option>
            <option value="DS">Filière : DS</option>
          </select>

          {allerVersAjout && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={allerVersAjout}
            >
              + Nouvel étudiant
            </button>
          )}
        </div>
      </div>

      {etudiantsFiltres.length === 0 ? (
        <p className="empty-text">
          Aucun étudiant ne correspond à votre recherche.
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>NOM</th>
                <th>PRÉNOM</th>
                <th>ÂGE</th>
                <th>FILIÈRE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {etudiantsFiltres.map((etudiant) => (
                <tr key={etudiant.id}>
                  <td className="text-muted">#{etudiant.id}</td>
                  <td className="font-medium">{etudiant.nom}</td>
                  <td>{etudiant.prenom}</td>
                  <td>{etudiant.age} ans</td>
                  <td>
                    <span
                      className={`badge badge-${etudiant.filiere.toLowerCase()}`}
                    >
                      {etudiant.filiere}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-icon-delete"
                      title={`Supprimer ${etudiant.nom} ${etudiant.prenom}`}
                      onClick={() => supprimerEtudiant(etudiant.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="table-footer">
        <span>
          Affichage de {etudiantsFiltres.length} étudiant
          {etudiantsFiltres.length > 1 ? "s" : ""} sur {etudiants.length}
        </span>
      </div>
    </div>
  );
}

export default ListeEtudiants;
