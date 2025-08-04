import { StyledHeader, Menu, StyledLink, ClickableLogo } from "./Styles";

export default function Header() {
  return (
    <StyledHeader>
      <ClickableLogo to='/'>
        <img src='/dti.png' alt='Logo DTI' />
      </ClickableLogo>

      <Menu>
        <StyledLink to='/' className={({ isActive }) => (isActive ? "active" : "")}>
          NOVO ALUNO
        </StyledLink>
        <StyledLink to='/class' className={({ isActive }) => (isActive ? "active" : "")}>
          RESUMO DA TURMA
        </StyledLink>
      </Menu>
    </StyledHeader>
  );
}
