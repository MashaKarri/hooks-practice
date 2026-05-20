import { useState } from "react";

import { Wrapper, Count, Buttons, Button, Message } from "./Counter.styled.js";

export const Counter = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const add = () => {
    if (count < 10) {
      setCount(count + 1);
      setMessage("");
    } else {
      setMessage("Ви досягнули максимального значення");
    }
  };

  const minus = () => {
    if (count > 0) {
      setCount(count - 1);
      setMessage("");
    } else {
      setMessage("Ви досягнули мінімального значення");
    }
  };

  return (
    <Wrapper>
      <Count>{count}</Count>

      <Buttons>
        <Button onClick={add}>+</Button>
        <Button onClick={minus}>-</Button>
      </Buttons>

      {message && <Message>{message}</Message>}
    </Wrapper>
  );
};
