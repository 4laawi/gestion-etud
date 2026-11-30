import { useState } from "react";

function FormulaireEtudiant({ ajouterEtudiant }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [filiere, setFiliere] = useState("");
  const [email, setEmail] = useState("");
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  const reinitialiserChamps = () => {
    setNom("");
    setPrenom("");
    setAge("");
    setFiliere("");
    setEmail("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSucces("");

    if (!nom.trim() || !prenom.trim() || !age || !filiere) {
      setErreur("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    const ageNombre = Number(age);
    if (Number.isNaN(ageNombre) || ageNombre <= 0) {
      setErreur("L'âge doit être un nombre supérieur à 0.");
      return;
    }

    const nouvelEtudiant = {
      id: Date.now(),
      nom: nom.trim(),
      prenom: prenom.trim(),
      age: ageNombre,
      filiere,
      email: email.trim(),
    };

    ajouterEtudiant(nouvelEtudiant);
    setErreur("");
    setSucces("Étudiant ajouté avec succès !");
    reinitialiserChamps();
  };

  const handleReset = () => {
    reinitialiserChamps();
    setErreur("");
    setSucces("");
  };

  return (
    <div className="panel form-panel">
      {succes && (
        <div className="alert-success" role="status">
          ✅ {succes}
        </div>
      )}

      {erreur && (
        <div className="alert-error" role="alert">
          ⚠️ {erreur}
        </div>
      )}

      <div className="panel-header">
        <h3>📝 Informations de l'étudiant</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <div className="form-group">
          <label htmlFor="etudiant-nom">
            Nom <span className="required">*</span>
          </label>
          <input
            id="etudiant-nom"
            type="text"
            placeholder="Ex : Alami"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="etudiant-prenom">
            Prénom <span className="required">*</span>
          </label>
          <input
            id="etudiant-prenom"
            type="text"
            placeholder="Ex : Ahmed"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="etudiant-age">
            Âge <span className="required">*</span>
          </label>
          <input
            id="etudiant-age"
            type="number"
            min="1"
            placeholder="Ex : 20"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="etudiant-filiere">
            Filière <span className="required">*</span>
          </label>
          <select
            id="etudiant-filiere"
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
          >
            <option value="">Sélectionner une filière</option>
            <option value="DAI">DAI</option>
            <option value="DS">DS</option>
          </select>
        </div>

        <div className="form-group form-span-2">
          <label htmlFor="etudiant-email">Email</label>
          <input
            id="etudiant-email"
            type="email"
            placeholder="etudiant@exemple.ma"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-actions form-span-2">
          <button type="submit" className="btn btn-success">
            + Ajouter l'étudiant
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            🔄 Réinitialiser
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormulaireEtudiant;
