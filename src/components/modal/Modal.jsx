import React, { useEffect, useRef } from "react";

import PowerIcon from "../icons/PowerIcon";
import SettingsIcon from "../icons/SettingsIcon";
import CloseIcon from "../icons/CloseIcon";
import Chat from "../chat/Chat";

const Modal = ({ top, left, onClose }) => {
  console.log(top, left, onClose, "The position values are here.");
  console.log("Trying to opent the modal.");
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);
  return (
    <div
      ref={modalRef}
      // className="absolute min-w-[500px] max-w-[500px] mb-8 rounded-lg shadow-lg mb-2"
      style={{
        top,
        left,
        ...modalStyles,
      }}
    >
      {console.log("I'm inside the modal")}
      <div className="container p-2 border-2 border-red-300">
        <header className="flex justify-end gap-2 ">
          <PowerIcon />
          <SettingsIcon />
          <CloseIcon />
        </header>
        <Chat />
      </div>
    </div>
  );
};

const modalStyles = {
  position: "absolute",
  backgroundColor: "#fff",
  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.8)",
  borderRadius: "8px",
  zIndex: "10000",
  minWidth: "500px",
  maxWidth: "500px",
  maxHeight: "800px",
  marginBottom: "32px",
};
export default Modal;
