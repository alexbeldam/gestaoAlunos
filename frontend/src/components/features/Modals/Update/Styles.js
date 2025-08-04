import styled from "styled-components";
import { colors } from "../../../../styles/styleVariables";

export const Container = styled.div`
  input {
    width: 100%;
    background-color: ${colors.white};
    border: 1px solid ${colors.black};
  }

  div:has(input):not(:first-child) {
    margin-top: 1rem;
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

export const FormContainer = styled.div`
  height: 100%;
  width: 100%;

  p {
    margin-bottom: 1rem;

    &:not(:first-child) {
      margin-top: 1rem;
    }
  }
`;
