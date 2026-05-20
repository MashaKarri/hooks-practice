import { useState, useEffect } from "react";

import { Wrapper, Card, Title } from "./Pockemon.styled.js";

export const Pockemon = () => {
  const [pockemon, setPockemon] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
      .then((res) => res.json())
      .then((data) => setPockemon(data.results));
  }, []);

  return (
    <Wrapper>
      {pockemon.map((item) => (
        <Card key={item.name}><Title>{item.name}</Title></Card>
      ))}
    </Wrapper>
  );
};
