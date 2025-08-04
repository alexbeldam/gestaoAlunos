import { forwardRef } from "react";
import { Container } from "./Styles";

const Input = forwardRef(function Input(props, ref) {
  const { error, ...rest } = props;

  return (
    <Container>
      {error && <p>{error.message}</p>}
      <input {...rest} ref={ref} />
    </Container>
  );
});

export default Input;
