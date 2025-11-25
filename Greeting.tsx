// Importation de React
import React from 'react';

// Définition de l'interface des propriétés du composant
// Ici, nous précisons que le composant attend une propriété 'name' de type string
interface GreetingProps {
  name: string;
}

// Déclaration du composant fonctionnel avec typage des propriétés
// On utilise GreetingProps pour garantir la sécurité des types
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Rendu du composant : affiche un message de salutation avec le nom passé en propriété
  return <div>Bonjour, {name} !</div>;
};

// Exportation du composant pour pouvoir l'utiliser ailleurs dans l'application
export default Greeting;
