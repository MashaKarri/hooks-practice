import styled from "styled-components";

export const Wrapper = styled.form`
  width: 260px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  background-color: white;
  border: 2px solid #e2e8e4;
  border-radius: 10px;
`;

export const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 10px;
  font-family: "League Spartan", sans-serif;
  font-size: 17px;
  font-weight: 300;
  outline: none;

  &:focus {
    border-color: black;
  }
`;

export const Button = styled.button`
  padding: 10px;
  border: none;
  border-radius: 10px;
  background-color: black;
  font-family: "Nunito", sans-serif;
  font-size: 14px;
  color: white;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;
