import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(email.trim(), motDePasse);
    if (!ok) {
      setErreur("Email ou mot de passe incorrect");
    } else {
      setErreur("");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-hero">
          <div className="login-school">
            <span className="school-badge">EST Laâyoune</span>
          </div>

          <div className="login-hero-content">
            <h1>Application de gestion des étudiants</h1>
            <p>
              Consultez, ajoutez et analysez les données de vos étudiants en
              quelques clics.
            </p>
            <div className="login-tags">
              <span className="login-tag">React.js</span>
              <span className="login-tag">Authentification</span>
              <span className="login-tag">Statistiques</span>
            </div>
          </div>
        </div>

        <div className="login-form-panel">
          <div className="login-card">
            <h2>Bienvenue 👋</h2>
            <p className="login-subtitle">
              Connectez-vous pour accéder au tableau de bord
            </p>

            {erreur && <div className="alert-error">⚠️ {erreur}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Adresse email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="admin@est.ma"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="motDePasse">Mot de passe</label>
                <input
                  id="motDePasse"
                  type="password"
                  placeholder="••••••••"
                  value={motDePasse}
                  onChange={(e) => setMotDePasse(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Se connecter →
              </button>
            </form>

            <div className="login-hint">
              Compte de test : <strong>admin@est.ma</strong> /{" "}
              <strong>admin123</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
