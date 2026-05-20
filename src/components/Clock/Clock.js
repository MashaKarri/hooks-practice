import { useState, useEffect } from "react";

import { Wrapper, Time } from "./Clock.styled.js";

export const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Wrapper>
      <Time>{time.toLocaleTimeString()}</Time>
    </Wrapper>
  );
};
