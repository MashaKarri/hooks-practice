import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
`;

export const Button = styled.button`
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background-color: ${({ color }) => color};
  color: white;
  font-family: "League Spartan", sans-serif;
  font-size: 16px;
  font-weight: 400;
  text-transform: capitalize;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);

  &:hover {
    opacity: 0.9;
  }
`;
