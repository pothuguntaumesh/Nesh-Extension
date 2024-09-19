import React, { useEffect, useRef } from "react";

import PowerIcon from "./icons/PowerIcon";
import SettingsIcon from "./icons/SettingsIcon";
import CloseIcon from "./icons/CloseIcon";

const Modal = ({ top, left, onClose }) => {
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
    <div style={{ ...modalStyles, top, left }} ref={modalRef}>
      <div style={bannerStyles}>
        <PowerIcon />
        <SettingsIcon />
        <CloseIcon />
      </div>
      <div>
        <input placeholder="Ask me to write anything" />
      </div>
    </div>
  );
};

const modalStyles = {
  position: "absolute",
  backgroundColor: "#fff",
  padding: "20px",
  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
  borderRadius: "8px",
  zIndex: "10000",
  minWidth: "300px",
};
const bannerStyles = {
  position: "relative",
  display: "flex",
  justifyContent: "end",
  gap: "1rem",
};

export default Modal;
