import styled from "styled-components";
import { colors } from "../../../../styles/styleVariables";

export const Container = styled.div`
  position: fixed;
  inset: 0;
  background-color: ${colors.dim};
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ModalContainer = styled.div`
  background-color: ${colors.white};
  color: ${colors.black};
  width: fit-content;
  max-width: 35vw;
  border-radius: 20px;
  overflow: hidden;
  text-align: center;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.2);
  font-size: clamp(1.6rem, 2vw, 2rem);
  padding: 16px;
`;

export const ModalHeader = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  padding-top: 35px;
`;

export const ModalTitle = styled.h2`
  font-weight: bold;
  font-size: clamp(2.1rem, 4vw, 2.5rem);
  color: ${colors.black};
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 6px;
  right: 6px;
  background: transparent;
  border: none;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  cursor: pointer;
  color: ${colors.gray};
  transition: background-color 0.2s ease, color 0.2s ease;
  font-size: 25px;

  &:hover {
    background-color: ${colors.gray};
    color: ${colors.black};
  }
`;

export const ModalContent = styled.div`
  padding: 0 20px;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: center;
  padding: 16px 20px;

  & > button + button {
    margin-left: 10px;
  }
`;
