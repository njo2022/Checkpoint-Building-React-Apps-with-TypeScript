// Importation de React et du Component
import React, { Component } from 'react';

// Définition de l'interface des propriétés du composant
// Ici, le composant ne reçoit aucune propriété, donc l'interface est vide
interface CounterProps {}

// Définition de l'interface de l'état du composant
// L'état contient une seule propriété 'count' de type number
interface CounterState {
  count: number;
}

// Déclaration de la classe Counter avec typage des propriétés et de l'état
class Counter extends Component<CounterProps, CounterState> {
  // Initialisation de l'état dans la classe
  state: CounterState = {
    count: 0,
  };

  // Méthode pour incrémenter le compteur
  // Utilise setState pour mettre à jour l'état
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // Méthode de rendu du composant
  // Affiche la valeur du compteur et un bouton pour l'incrémenter
  render() {
    return (
      <div>
        <p>Compteur : {this.state.count}</p>
        <button onClick={this.increment}>Incrémenter</button>
      </div>
    );
  }
}

// Exportation du composant pour l'utiliser ailleurs dans l'application
export default Counter;
