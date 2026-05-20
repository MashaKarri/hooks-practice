import styled from "styled-components";

export const Wrapper = styled.div`
  width: 320px;
  margin: 0 auto;
  padding: 20px;
  border: 2px solid #c9dfe3ff;
  border-radius: 8px;
  background-color: #fff;
`;

export const Title = styled.h2`
  font-family: "Viga", sans-serif;
  text-align: center;
  margin-bottom: 15px;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: 1px;
`;

export const Input = styled.input`
  width: 65%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-family: "League Spartan", sans-serif;
  font-size: 17px;
  font-weight: 300;
  outline: none;

  &:focus {
    border-color: black;
  }
`;

export const Button = styled.button`
  margin-left: 10px;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background-color: #2d7942ff;
  font-family: "Nunito", sans-serif;
  font-weight: 400;
  color: white;

  &:hover {
    opacity: 0.8;
  }
`;

export const List = styled.ul`
  margin-top: 15px;
  padding: 0;
  list-style: none;
`;

export const Item = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 10px;
  margin-bottom: 8px;
  border-radius: 8px;
  background-color: #fff;
  border: 1px solid #eee;

  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: "Nunito", sans-serif;
    font-size: 16px;
    color: red;
  }
`;
