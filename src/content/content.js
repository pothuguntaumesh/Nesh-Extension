// import { createRoot } from "react-dom/client";
// import Modal from "../components/Modal";
// import { generateText } from "../api/apiService"; // Assuming this handles the API call

// // Function to create the purple dot next to the input or contentEditable div
// const createDot = (inputElement) => {
//   // Remove any existing dot before creating a new one
//   const existingDot = document.querySelector(".nesh-dot");
//   const handleModalOnClose = () => {};
//   if (existingDot) {
//     existingDot.remove();
//   }

//   const dot = document.createElement("div");
//   dot.style.width = "10px"; // Make it larger for testing purposes
//   dot.style.height = "10px";
//   dot.style.backgroundColor = "#7C5DFA"; // Purple color
//   dot.style.position = "absolute";
//   dot.style.borderRadius = "50%";
//   dot.style.border = "1px solid gray";
//   dot.style.top = `${
//     inputElement.offsetTop + inputElement.offsetHeight - 15
//   }px`;
//   dot.style.left = `${
//     inputElement.offsetLeft + inputElement.offsetWidth - 15
//   }px`;
//   dot.style.zIndex = "10000"; // Ensure dot is on top of other elements
//   dot.style.pointerEvents = "auto"; // Ensure it can receive click events
//   dot.classList.add("nesh-dot");

//   inputElement.parentElement.style.position = "relative"; // Make sure the parent is positioned relatively
//   inputElement.parentElement.appendChild(dot); // Append the dot to the input's parent element

//   // Add a mousedown event listener to prevent the input from losing focus
//   dot.addEventListener("mousedown", (event) => {
//     event.preventDefault(); // Prevent the input from losing focus
//   });

//   // Add a click event listener to the dot
//   dot.addEventListener("click", (event) => {
//     event.stopPropagation(); // Prevent event bubbling
//     console.log("Dot clicked!");

//     // Keep the focus on the input element
//     inputElement.focus();

//     // Create a modal container dynamically if it doesn't exist
//     let modalContainer = document.getElementById("nesh-modal-container");
//     if (!modalContainer) {
//       modalContainer = document.createElement("div");
//       modalContainer.id = "nesh-modal-container";
//       document.body.appendChild(modalContainer);
//     }

//     // Get the position of the input element for modal positioning
//     const rect = inputElement.getBoundingClientRect();
//     const top = `${rect.top + window.scrollY + 10}px`; // Adjust the position slightly below the input
//     const left = `${rect.left + window.scrollX + 10}px`; // Adjust the position slightly to the right

//     // Render the Modal using React
//     const root = createRoot(modalContainer);
//     root.render(
//       <Modal
//         top={top}
//         left={left}
//         onClose={() => {
//           root.unmount(); // Unmount the modal when close is clicked
//           modalContainer.remove(); // Remove the modal container from the DOM
//         }}
//       />
//     );
//   });

//   console.log("Click event listener added to dot");
// };

// // Function to remove the purple dot when the input loses focus, but not when the dot itself is clicked
// const removeDot = (inputElement, relatedTarget) => {
//   const dot = inputElement.parentElement.querySelector(".nesh-dot");
//   if (dot && (!relatedTarget || !dot.contains(relatedTarget))) {
//     dot.remove();
//     console.log("Dot removed");
//   }
// };

// // Function to detect non-sensitive, editable input fields, textareas, and contentEditable areas
// const isEditableElement = (target) => {
//   const tag = target.tagName;
//   const type = target.type?.toLowerCase();

//   // Exclude password fields and other sensitive input types
//   const sensitiveTypes = [
//     "password",
//     "file",
//     "number",
//     "date",
//     "datetime-local",
//     "month",
//     "week",
//     "time",
//     "color",
//     "select",
//   ];

//   if (tag === "SELECT") {
//     return false;
//   }
//   if (target.isContentEditable && target.classList.contains("dropdown")) {
//     return false;
//   }

//   return (
//     tag === "TEXTAREA" ||
//     (tag === "INPUT" && !sensitiveTypes.includes(type)) ||
//     target.isContentEditable
//   );
// };

// // Listen for focus on editable input fields, textareas, and contentEditable divs
// document.addEventListener("focusin", (event) => {
//   const target = event.target;

//   if (isEditableElement(target)) {
//     createDot(target);

//     // Keydown listener for /nesh detection
//     const handleKeydown = function (e) {
//       const value = e.target.value || e.target.innerText;

//       if (e.key === "Enter" && value.includes("/nesh")) {
//         const neshIndex = value.indexOf("/nesh");
//         const userInputAfterNesh = value.substring(neshIndex + 5).trim();
//         const userInputBeforeNesh = value.substring(0, neshIndex);
//         handleNeshCommand(target, userInputAfterNesh, userInputBeforeNesh);
//       }
//     };

//     // Avoid adding duplicate event listeners
//     target.removeEventListener("keydown", handleKeydown);
//     target.addEventListener("keydown", handleKeydown);
//   }
// });

// // Remove the purple dot when the input loses focus, but not when interacting with the dot itself
// document.addEventListener("focusout", (event) => {
//   const target = event.target;
//   const relatedTarget = event.relatedTarget;

//   // Prevent dot from being removed if the focusout is triggered by clicking on the dot
//   removeDot(target, relatedTarget);
// });

// // Function to handle the /nesh command for textareas, input fields, and contentEditable divs
// const handleNeshCommand = async (
//   inputElement,
//   userInputAfterNesh,
//   userInputBeforeNesh
// ) => {
//   console.log(userInputBeforeNesh);

//   try {
//     const aiResponse = await generateText(
//       userInputAfterNesh,
//       userInputBeforeNesh
//     );
//     const originalText = inputElement.value || inputElement.innerText;
//     console.log(originalText, "original text");

//     const neshIndex = originalText.indexOf("/nesh");
//     const finalText = originalText.substring(0, neshIndex) + aiResponse;

//     // Replace '/nesh' with the AI-generated text
//     if (inputElement.isContentEditable) {
//       inputElement.innerText = finalText;
//     } else {
//       inputElement.value = finalText;
//     }
//   } catch (error) {
//     console.error("Error fetching AI response:", error);
//   }
// };

import { createRoot } from "react-dom/client";
import Modal from "../components/modal/Modal";
import { generateText } from "../api/apiService"; // Assuming this handles the API call

// Function to create the purple dot next to the input or contentEditable div
const createDot = (inputElement) => {
  // Remove any existing dot before creating a new one
  const existingDot = document.querySelector(".nesh-dot");

  if (existingDot) {
    existingDot.remove();
  }

  const dot = document.createElement("div");
  dot.style.width = "10px"; // Dot size
  dot.style.height = "10px";
  dot.style.backgroundColor = "#7C5DFA"; // Purple color
  dot.style.position = "absolute";
  dot.style.borderRadius = "50%";
  dot.style.border = "1px solid gray";
  dot.style.top = `${
    inputElement.offsetTop + inputElement.offsetHeight - 15
  }px`;
  dot.style.left = `${
    inputElement.offsetLeft + inputElement.offsetWidth - 15
  }px`;
  dot.style.zIndex = "10000"; // Ensure dot is on top of other elements
  dot.style.pointerEvents = "auto"; // Ensure it can receive click events
  dot.classList.add("nesh-dot");

  inputElement.parentElement.style.position = "relative"; // Ensure relative positioning
  inputElement.parentElement.appendChild(dot); // Append the dot to the input's parent element

  // Add a mousedown event listener to prevent the input from losing focus
  dot.addEventListener("mousedown", (event) => {
    event.preventDefault(); // Prevent the input from losing focus
  });

  // Add a click event listener to the dot
  dot.addEventListener("click", (event) => {
    event.stopPropagation(); // Prevent event bubbling
    console.log("Dot clicked!");

    // Keep the focus on the input element
    inputElement.focus();

    // Open the modal
    openModal(inputElement);
  });

  console.log("Click event listener added to dot");
};

// Function to open the modal dynamically
const openModal = (inputElement) => {
  // Check if the modal is already open
  let modalContainer = document.getElementById("nesh-modal-container");

  // Only proceed if the modal is not already open
  if (!modalContainer) {
    modalContainer = document.createElement("div");
    modalContainer.id = "nesh-modal-container";
    document.body.appendChild(modalContainer);
  } else {
    return; // Prevent multiple modal instances
  }

  const rect = inputElement.getBoundingClientRect();
  const top = `${rect.top + window.scrollY + 10}px`; // Adjust position
  const left = `${rect.left + window.scrollX + 10}px`;

  const root = createRoot(modalContainer);
  root.render(
    <Modal
      top={top}
      left={left}
      onClose={() => closeModal(modalContainer, root)}
    />
  );
};

// Function to close the modal
const closeModal = (modalContainer, root) => {
  if (modalContainer) {
    root.unmount(); // Unmount React component
    modalContainer.remove(); // Remove the modal container from the DOM
  }
};

// Function to remove the purple dot when the input loses focus, but not when interacting with the dot itself
const removeDot = (inputElement, relatedTarget) => {
  const dot = inputElement.parentElement.querySelector(".nesh-dot");
  // Only remove the dot if focus was not moved to the dot itself
  if (dot && (!relatedTarget || !dot.contains(relatedTarget))) {
    dot.remove();
    console.log("Dot removed");
  }
};

// Function to detect non-sensitive, editable input fields, textareas, and contentEditable areas
const isEditableElement = (target) => {
  const tag = target.tagName;
  const type = target.type?.toLowerCase();

  // Exclude password fields and other sensitive input types
  const sensitiveTypes = [
    "password",
    "file",
    "number",
    "date",
    "datetime-local",
    "month",
    "week",
    "time",
    "color",
    "select",
  ];

  if (tag === "SELECT") {
    return false;
  }
  if (target.isContentEditable && target.classList.contains("dropdown")) {
    return false;
  }

  return (
    tag === "TEXTAREA" ||
    (tag === "INPUT" && !sensitiveTypes.includes(type)) ||
    target.isContentEditable
  );
};

// Listen for focus on editable input fields, textareas, and contentEditable divs
document.addEventListener("focusin", (event) => {
  const target = event.target;

  if (isEditableElement(target)) {
    createDot(target);

    // Keydown listener for /nesh detection
    const handleKeydown = function (e) {
      const value = e.target.value || e.target.innerText;

      if (e.key === "Enter" && value.includes("/nesh")) {
        const neshIndex = value.indexOf("/nesh");
        const userInputAfterNesh = value.substring(neshIndex + 5).trim();
        const userInputBeforeNesh = value.substring(0, neshIndex);
        handleNeshCommand(target, userInputAfterNesh, userInputBeforeNesh);
      }
    };

    // Avoid adding duplicate event listeners
    target.removeEventListener("keydown", handleKeydown);
    target.addEventListener("keydown", handleKeydown);
  }
});

// Remove the purple dot when the input loses focus, but not when interacting with the dot itself
document.addEventListener("focusout", (event) => {
  const target = event.target;
  const relatedTarget = event.relatedTarget;

  // Prevent dot from being removed if the focusout is triggered by clicking on the dot
  removeDot(target, relatedTarget);
});

// Function to handle the /nesh command for textareas, input fields, and contentEditable divs
const handleNeshCommand = async (
  inputElement,
  userInputAfterNesh,
  userInputBeforeNesh
) => {
  console.log(userInputBeforeNesh);

  try {
    const aiResponse = await generateText(
      userInputAfterNesh,
      userInputBeforeNesh
    );
    const originalText = inputElement.value || inputElement.innerText;
    console.log(originalText, "original text");

    const neshIndex = originalText.indexOf("/nesh");
    const finalText = originalText.substring(0, neshIndex) + aiResponse;

    // Replace '/nesh' with the AI-generated text
    if (inputElement.isContentEditable) {
      inputElement.innerText = finalText;
    } else {
      inputElement.value = finalText;
    }
  } catch (error) {
    console.error("Error fetching AI response:", error);
  }
};
