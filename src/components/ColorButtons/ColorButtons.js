import { useState, useEffect } from "react";

import { Wrapper, Button } from "./ColorButtons.styled.js";

const colors = ["red", "blue", "green", "purple"];

export const ColorButtons = () => {
  const [backgroundColor, setBackgroundColor] = useState("white");

  useEffect(() => {
    document.body.style.backgroundColor = backgroundColor;
  }, [backgroundColor]);

  const randomColor = () => {
    const random = `rgb(
      ${Math.floor(Math.random() * 256)},
      ${Math.floor(Math.random() * 256)},
      ${Math.floor(Math.random() * 256)}
    )`;

    setBackgroundColor(random);
  };

  return (
    <Wrapper>
      {colors.map((color) => (
        <Button
          key={color}
          color={color}
          onClick={() => setBackgroundColor(color)}
        >
          {color}
        </Button>
      ))}

      <Button color="black" onClick={randomColor}>
        Random
      </Button>
    </Wrapper>
  );
};
