import styled from "styled-components";
import { colors } from "../../../styles/styleVariables";

export const Table = styled.table`
  table-layout: fixed;
  border-collapse: collapse;
  text-align: center;
  color: ${colors.white};
  font-size: 1.5rem;
  width: 100%;

  th {
    height: 30px;
  }

  td {
    height: 45px;
  }

  thead,
  tr:not(:last-child) {
    border-bottom: 2px solid ${colors.white};
  }
`;

export const Actions = styled.td`
  display: inline-flex;
  width: 100%;
  align-items: center;
  justify-content: space-evenly;
  height: 100%;
`;
