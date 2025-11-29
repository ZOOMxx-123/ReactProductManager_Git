import React, { useState } from "react";
import "./App.css";

function FormulaireProduit({ ajouter }) {
  const [libelle, setLibelle] = useState("");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    ajouter(libelle, Number(prix), Number(quantite));
    setLibelle("");
    setPrix("");
    setQuantite("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Libellé"
        value={libelle}
        onChange={(e) => setLibelle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Prix"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantité"
        value={quantite}
        onChange={(e) => setQuantite(e.target.value)}
      />
      <button>Ajouter</button>
    </form>
  );
}

function ListeProduits({ produits, supprimer }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Libellé</th>
          <th>Prix</th>
          <th>Quantité</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {produits.map((p) => (
          <tr key={p.id}>
            <td>{p.libelle}</td>
            <td>{p.prix}</td>
            <td>{p.quantite}</td>
            <td>
              <button onClick={() => supprimer(p.id)}>Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function App() {
  const [produits, setProduits] = useState([
    { id: 1, libelle: "Stylo", prix: 5, quantite: 20 },
    { id: 2, libelle: "Cahier", prix: 15, quantite: 10 },
    { id: 3, libelle: "Crayon", prix: 3, quantite: 30 },
    { id: 4, libelle: "Règle", prix: 7, quantite: 12 },
    { id: 5, libelle: "Gomme", prix: 4, quantite: 25 },
  ]);

  const [afficher, setAfficher] = useState(true);

  const supprimerProduit = (id) =>
    setProduits(produits.filter((p) => p.id !== id));

  const ajouterProduit = (libelle, prix, quantite) => {
    const nouveau = {
      id: produits.length + 1,
      libelle,
      prix,
      quantite,
    };
    setProduits([...produits, nouveau]);
  };

  return (
    <div>
      <h2>Gestion des produits</h2>
      <FormulaireProduit ajouter={ajouterProduit} />
      <button onClick={() => setAfficher(!afficher)}>
        {afficher ? "Cacher la liste" : "Afficher la liste"}
      </button>
      {afficher && (
        <ListeProduits produits={produits} supprimer={supprimerProduit} />
      )}
    </div>
  );
}

export default  App;
