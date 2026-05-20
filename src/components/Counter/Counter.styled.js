import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Count = styled.p`
  font-family: "League Spartan", sans-serif;
  font-size: 32px;
  font-weight: 400;
  margin: 0 0 10px 0;
`;

export const Buttons = styled.div`
  display: flex;
  gap: 10px;
`;

export const Button = styled.button`
  padding: 8px 16px;
  border: none;
  font-size: 16px;
  background-color: #c4dfe6;
  cursor: pointer;
  border-radius: 6px;

  &:hover {
    opacity: 0.8;
  }
`;

export const Message = styled.p`
  margin-top: 10px;
  color: red;
  font-family: "Nunito", sans-serif;
  font-size: 17px;
`;
