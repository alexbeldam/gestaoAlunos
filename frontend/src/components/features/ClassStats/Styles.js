import styled from "styled-components";
import { colors } from "../../../styles/styleVariables";

export const Container = styled.div`
  color: ${colors.white};

  table {
    margin: 0 auto;
    border-collapse: collapse;
    table-layout: fixed;

    th {
      text-align: left;
    }

    td {
      text-align: center;
    }

    tr {
      height: 30px;
    }

    tr:not(:last-child) {
      border-bottom: 2px solid ${colors.white};
    }

    max-width: 40%;
    min-width: 30%;
  }

  p {
    margin-top: 10px;
  }

  h1:last-of-type {
    margin-top: 10px;
  }
`;
