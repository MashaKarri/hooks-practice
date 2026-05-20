import { useState } from "react";

import { Wrapper, Box, Input } from "./ChangeColor.styled.js";

export const ChangeColor = () => {
  const [color, setColor] = useState("pink");

  return (
    <Wrapper>
      <Box color={color}></Box>

      <Input
        type="color"
        value={color}
        onChange={(e) => {
          setColor(e.target.value);
        }}
      />
    </Wrapper>
  );
};
