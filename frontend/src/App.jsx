import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    axios
      .get("/api/pokemons")
      .then((response) => {
        setPokemons(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  return (
    <>
      <h1>hello there</h1>
      <p>POKEMONS:{pokemons.length}</p>
      {pokemons.map((pokemon, index) => {
        return (
          <div key={pokemon.id}>
            <h3>{pokemon.title}</h3>
            <p>{pokemon.content}</p>
          </div>
        );
      })}
    </>
  );
}

export default App;
