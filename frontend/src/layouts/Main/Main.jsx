import { Container } from "./Styles";
import { Outlet } from "react-router-dom";
import { Header } from "../../components";

export default function Main() {
  return (
    <Container>
      <Header />
      <Outlet />
    </Container>
  );
}
