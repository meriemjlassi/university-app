import { useState, useContext } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "./context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  // Ajouter un étudiant
  function ajouterEtudiant(nouvelEtudiant) {
    const nouvelId =
      etudiants.length > 0 ? Math.max(...etudiants.map((e) => e.id)) + 1 : 1;
    setEtudiants([...etudiants, { ...nouvelEtudiant, id: nouvelId }]);
    setAfficherFormulaire(false);
  }

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((e) => e.id !== id));
  }

  // Sélectionner un étudiant à modifier
  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  // Enregistrer la modification
  function enregistrerModification(etudiantModifie) {
    setEtudiants(
      etudiants.map((e) => (e.id === etudiantModifie.id ? etudiantModifie : e))
    );
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button
          className="btn-toggle"
          onClick={() => {
            setAfficherFormulaire(!afficherFormulaire);
            setEtudiantAModifier(null);
          }}
        >
          {afficherFormulaire ? "×" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <input
        type="text"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="liste-etudiants">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;