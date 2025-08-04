import styled from "styled-components";
import { colors } from "../../../styles/styleVariables";

export const Button = styled.button`
  cursor: pointer;
  background-color: ${colors.blue};
  border: none;
  outline: none;
  font-weight: bold;
  border-radius: 10px;
  padding: clamp(4px, 0.8vw, 6px) clamp(10px, 2vw, 15px);
  transition: background-color 0.2s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(0.85);
  }
`;
