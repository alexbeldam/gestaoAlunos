import styled from "styled-components";
import { colors } from "../../../../styles/styleVariables";

export const Container = styled.div`
  input {
    width: 100%;
    background-color: ${colors.white};
    border: 1px solid ${colors.black};
  }
`;

export const Button = styled.button`
  all: unset;
  cursor: pointer;
  transition: transform 0.2s ease, color 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;
