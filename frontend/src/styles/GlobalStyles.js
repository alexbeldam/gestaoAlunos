import { createGlobalStyle } from "styled-components";
import { colors, fonts } from "./styleVariables";

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    outline: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 62.5%; 
    scroll-behavior: smooth;

    @media (prefers-reduced-motion: reduce) {
      scroll-behavior: auto;
    }
  }

  body {
    font-family: ${fonts.UIStack};
    font-size: 1.4rem;
    background-color: ${colors.black};
    color: ${colors.blue};
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
  }

  html, body, #root {
    height: 100%;
  }
`;

export default GlobalStyles;
