import styled from "styled-components";

export const Wrapper = styled.ul`
  width: 220px;
  margin: 0 auto;
  padding: 18px 22px;
  background-color: white;
  border: 2px solid #f4ebdb;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  list-style: none;
`;

export const Card = styled.li`
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e5e5;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const Title = styled.span`
  font-family: "League Spartan", sans-serif;
  font-size: 19px;
  font-weight: 300;
  text-transform: capitalize;
`;
