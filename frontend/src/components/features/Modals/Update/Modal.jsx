import { Button, Container, FormContainer } from "./Styles";
import { FiEdit } from "react-icons/fi";
import { useState } from "react";
import Form from "../../Forms/Update/Form";
import Modal from "../Base/Modal";
import FormButton from "../../../commons/FormButton/FormButton";

export default function UpdateModal({ student }) {
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
  }

  function hide() {
    setOpen(false);
  }

  return (
    <Container>
      <Button onClick={show}>
        <FiEdit />
      </Button>

      <Modal
        title={`Editar ${student?.name || "aluno"}`}
        open={open}
        onCancel={hide}
        footer={<FormButton form='update'>SALVAR</FormButton>}
      >
        <FormContainer>
          <Form student={student} hide={hide} />
        </FormContainer>
      </Modal>
    </Container>
  );
}
