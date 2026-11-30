import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Profil from "./Profil";
import ListeEtudiants from "./ListeEtudiants";
import FormulaireEtudiant from "./FormulaireEtudiant";
import Statistiques from "./Statistiques";




const PAGES_INFO = {
  accueil: {
    titre: "Tableau de bord",
    sousTitre: "Bienvenue, voici un résumé de votre application",
  },
  profil: {
    titre: "Mon profil",
    sousTitre: "Informations de l'utilisateur connecté",
  },
  consultation: {
    titre: "Liste des étudiants", sousTitre: "Rechercher, filtrer et gérer les étudiants",
  },
  nouveau: {
    titre: "Ajouter un étudiant",
    sousTitre: "Remplissez le formulaire puis validez",
  },
  stats: {
    titre: "Statistiques",
    sousTitre: "Analyse des données des étudiants",
  },
};







function Dashboard({ etudiants, ajouterEtudiant, supprimerEtudiant }) {
  const { utilisateur, logout } = useContext(AuthContext);
  const [page, setPage] = useState("accueil");

  const totalEtudiants = etudiants.length;
  const totalDAI = etudiants.filter((e) => e.filiere === "DAI").length;
  const totalDS = etudiants.filter((e) => e.filiere === "DS").length;
  const ageMoyen =
    totalEtudiants > 0
      ? (
        etudiants.reduce((somme, e) => somme + e.age, 0) / totalEtudiants
      )
        .toFixed(1)
        .replace(".", ",")
      : "0";







  const derniersEtudiants = [...etudiants].slice(-4).reverse();

  const initiales = (
    utilisateur.prenom
      ? utilisateur.prenom.slice(0, 2)
      : utilisateur.nom.slice(0, 2)
  ).toUpperCase();

  const infoPage = PAGES_INFO[page];

  const menuItems = [
    { id: "accueil", label: "Dashboard", icone: "🏠" },
    { id: "profil", label: "Profil", icone: "👤" },
    { id: "consultation", label: "Consultation", icone: "📋" },
    { id: "nouveau", label: "Nouvel étudiant", icone: "➕" },
    { id: "stats", label: "Statistiques", icone: "📊" },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">🎓</div>
          <div>
            <div className="brand-name">GestEtud</div>
            <div className="brand-sub">EST Laâyoune</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => setPage(item.id)}
            >
              <span className="nav-icon">{item.icone}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="btn-logout" onClick={logout}>
            <span>🚪</span>
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <h1 className="page-title">{infoPage.titre}</h1>
            <p className="page-subtitle">{infoPage.sousTitre}</p>
          </div>

          <div className="user-pill">
            <span className="user-avatar-sm">{initiales}</span>
            <span className="user-pill-name">
              {utilisateur.prenom || utilisateur.nom}
            </span>
          </div>
        </header>

        <main className="content-area">
          {page === "accueil" && (
            <div className="accueil-page">
              <section className="welcome-banner">
                <div>
                  <h2>Bonjour, {utilisateur.nom} 👋</h2>
                  <p>
                    Vous avez {totalEtudiants} étudiant
                    {totalEtudiants > 1 ? "s" : ""} enregistré
                    {totalEtudiants > 1 ? "s" : ""} cette année.
                  </p>
                </div>
                <div className="welcome-actions">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => setPage("nouveau")}
                  >
                    + Nouvel étudiant
                  </button>
                  <button
                    type="button"
                    className="btn btn-purple"
                    onClick={() => setPage("consultation")}
                  >
                    📋 Consulter
                  </button>
                </div>
              </section>

              <section className="cards-grid">
                <div className="stat-card">
                  <div className="stat-icon icon-blue">👥</div>
                  <div>
                    <div className="stat-value">{totalEtudiants}</div>
                    <div className="stat-label">Total étudiants</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon icon-green">💻</div>
                  <div>
                    <div className="stat-value">{totalDAI}</div>
                    <div className="stat-label">Filière DAI</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon icon-purple">📈</div>
                  <div>
                    <div className="stat-value">{totalDS}</div>
                    <div className="stat-label">Filière DS</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon icon-orange">🎂</div>
                  <div>
                    <div className="stat-value">{ageMoyen}</div>
                    <div className="stat-label">Âge moyen</div>
                  </div>
                </div>
              </section>

              <section className="panel">
                <div className="panel-header">
                  <h3>🕒 Derniers étudiants ajoutés</h3>
                </div>
                {derniersEtudiants.length === 0 ? (
                  <p className="empty-text">Aucun étudiant enregistré.</p>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ÉTUDIANT</th>
                          <th>ÂGE</th>
                          <th>FILIÈRE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {derniersEtudiants.map((etudiant) => (
                          <tr key={etudiant.id}>
                            <td className="font-medium">
                              {etudiant.nom} {etudiant.prenom}
                            </td>
                            <td>{etudiant.age} ans</td>
                            <td>
                              <span
                                className={`badge badge-${etudiant.filiere.toLowerCase()}`}
                              >
                                {etudiant.filiere}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          )}

          {page === "profil" && <Profil />}

          {page === "consultation" && (
            <ListeEtudiants
              etudiants={etudiants}
              supprimerEtudiant={supprimerEtudiant}
              allerVersAjout={() => setPage("nouveau")}
            />
          )}

          {page === "nouveau" && (
            <FormulaireEtudiant ajouterEtudiant={ajouterEtudiant} />
          )}

          {page === "stats" && <Statistiques etudiants={etudiants} />}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
