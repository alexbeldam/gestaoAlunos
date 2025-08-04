import { FiX } from "react-icons/fi";
import {
  Container,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  CloseButton,
  ModalContent,
  ModalFooter,
} from "./Styles";

export default function Modal({ title, open, onCancel, footer, children }) {
  if (!open) return;

  return (
    <Container>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
          <CloseButton onClick={onCancel}>
            <FiX />
          </CloseButton>
        </ModalHeader>
        <ModalContent>{children}</ModalContent>

        <ModalFooter>{footer}</ModalFooter>
      </ModalContainer>
    </Container>
  );
}
