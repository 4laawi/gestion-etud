import { useContext, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { etudiantsInitiaux } from "./data/etudiants";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const { utilisateur } = useContext(AuthContext);
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  const ajouterEtudiant = (nouvelEtudiant) => {
    setEtudiants([...etudiants, nouvelEtudiant]);
  };

  const supprimerEtudiant = (id) => {
    setEtudiants(etudiants.filter((etudiant) => etudiant.id !== id));
  };

  if (!utilisateur) {
    return <Login />;
  }

  return (
    <Dashboard
      etudiants={etudiants}
      ajouterEtudiant={ajouterEtudiant}
      supprimerEtudiant={supprimerEtudiant}
    />
  );
}

export default App;
