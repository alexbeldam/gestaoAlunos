import { Button, Container } from "./Styles";
import { FiTrash } from "react-icons/fi";
import { useState } from "react";
import Modal from "../Base/Modal";
import FormButton from "../../../commons/FormButton/FormButton";
import { useDeleteStudent } from "../../../../hooks/students";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

export default function DeleteModal({ student }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { mutate: deleteStudent, isPending } = useDeleteStudent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });

      toast.success("Deletado com sucesso");
    },
    onError: (err) => {
      const { data } = err.response;

      toast.error(data.message);
    },
  });

  function show() {
    setOpen(true);
  }

  function hide() {
    setOpen(false);
  }

  function handleOk() {
    hide();

    if (student) deleteStudent(student._id);
  }

  return (
    <Container>
      <Button onClick={show}>
        <FiTrash />
      </Button>

      <Modal
        title={`Excluir ${student?.name || "aluno"}`}
        open={open}
        onCancel={hide}
        footer={<FormButton onClick={handleOk}>EXCLUIR</FormButton>}
      >
        <p>Tem certeza que deseja excluir esse aluno?</p>
      </Modal>
    </Container>
  );
}
