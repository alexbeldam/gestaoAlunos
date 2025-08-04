import styled from "styled-components";
import { colors } from "../../styles/styleVariables";

export const Container = styled.div`
  margin-top: 2rem;
  text-align: center;
  display: flex;
  justify-content: space-around;

  h1 {
    color: ${colors.white};
  }
`;

export const TableContainer = styled.div`
  width: fit-content;
  max-width: 60%;
`;
