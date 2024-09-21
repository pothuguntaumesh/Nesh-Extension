// /src/components/ModalContainer.js
import React, { useState } from "react";
import ReactDOM from "react-dom";
import Modal from "./Modal";
import { getElementPosition } from "../../utils/utils";

export const ModalContainer = ({ inputElement }) => {
  const [isModalOpen, setModalOpen] = useState(true);

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  if (!inputElement || !isModalOpen) return null;

  // Get the input element position (top, left) from the domUtils function
  const { top, left } = getElementPosition(inputElement);

  // Render the modal beside the selected input
  return ReactDOM.createPortal(
    <Modal
      top={`${top + 30}px`}
      left={`${left}px`}
      onClose={handleCloseModal}
    />,
    document.body
  );
};
