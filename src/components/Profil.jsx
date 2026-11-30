import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Profil() {
  const { utilisateur, modifierUtilisateur } = useContext(AuthContext);

  const [edition, setEdition] = useState(false);
  const [formulaire, setFormulaire] = useState({ ...utilisateur });

  const initiales = (
    utilisateur.prenom
      ? utilisateur.prenom.slice(0, 2)
      : utilisateur.nom.slice(0, 2)
  ).toUpperCase();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulaire({ ...formulaire, [name]: value });
  };

  const handleEnregistrer = (e) => {
    e.preventDefault();
    modifierUtilisateur(formulaire);
    setEdition(false);
  };

  const handleAnnuler = () => {
    setFormulaire({ ...utilisateur });
    setEdition(false);
  };

  return (
    <div className="profil-grid">
      <div className="panel profil-card">
        <div className="profil-avatar">{initiales}</div>
        <h2 className="profil-name">{utilisateur.nom}</h2>
        <p className="profil-email">{utilisateur.email}</p>
        <span className="role-badge">🎓 {utilisateur.role}</span>

        {!edition && (
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => {
              setFormulaire({ ...utilisateur });
              setEdition(true);
            }}
          >
            ✏️ Modifier le profil
          </button>
        )}
      </div>

      <div className="panel profil-form-card">
        <div className="panel-header">
          <h3>👤 Informations personnelles</h3>
        </div>

        <form onSubmit={handleEnregistrer} className="form-grid">
          <div className="form-group">
            <label htmlFor="nom">Nom</label>
            <input
              id="nom"
              name="nom"
              type="text"
              value={formulaire.nom || ""}
              onChange={handleChange}
              disabled={!edition}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prenom">Prénom</label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              value={formulaire.prenom || ""}
              onChange={handleChange}
              disabled={!edition}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formulaire.email || ""}
              onChange={handleChange}
              disabled={!edition}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Rôle</label>
            <input
              id="role"
              name="role"
              type="text"
              value={formulaire.role || ""}
              onChange={handleChange}
              disabled={!edition}
            />
          </div>

          <div className="form-group">
            <label htmlFor="etablissement">Établissement</label>
            <input
              id="etablissement"
              name="etablissement"
              type="text"
              value={formulaire.etablissement || ""}
              onChange={handleChange}
              disabled={!edition}
            />
          </div>

          <div className="form-group">
            <label htmlFor="departement">Département</label>
            <input
              id="departement"
              name="departement"
              type="text"
              value={formulaire.departement || ""}
              onChange={handleChange}
              disabled={!edition}
            />
          </div>

          {edition && (
            <div className="form-actions form-span-2">
              <button type="submit" className="btn btn-success">
                💾 Enregistrer
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAnnuler}
              >
                Annuler
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Profil;
