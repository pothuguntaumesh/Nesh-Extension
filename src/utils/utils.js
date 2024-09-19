export const displayTypingEffect = (inputElement, text, startIndex) => {
  const words = text.split(" ");
  let i = 0;
  let typedText = text.substring(0, startIndex).trim();

  const interval = setInterval(() => {
    if (i < words.length) {
      typedText += " " + words[i];
      if (inputElement.isContentEditable) {
        inputElement.innerText = typedText.trim();
      } else {
        inputElement.value = typedText.trim();
      }
      i++;
    } else {
      clearInterval(interval);
    }
  }, 20);
};

export const getElementPosition = (element) => {
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
  };
};
