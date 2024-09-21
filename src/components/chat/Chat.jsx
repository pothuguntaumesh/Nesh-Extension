import React, { useRef, useState } from "react";
import { generateText } from "../../api/apiService";
import Loader from "../../assets/Loader";

const Chat = () => {
  const inputRef = useRef(null);
  const [messages, setMessages] = useState([]);
  //   const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleKeyPress = async (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      inputRef.current.value.trim()
    ) {
      //Now after this we must add this message to messages and send it to chatgpt.
      //For now lets get the answer from GPT and show it as a message. That should be sufficient.
      setIsLoading(true);
      const prompt = inputRef.current.value.trim();
      inputRef.current.value = "";
      const context = messages;

      const response = await generateText(prompt, context);
      console.log(response, "This is the response");
      setMessages((prev) => {
        return [...prev, response];
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="flex my-1 flex-col">
      <div className="overflow-scroll max-h-[600px] mt-2">
        {messages?.length > 0 && (
          <div className="bg-gray-400 my-3 rounded-lg p-2 ml-20 whitespace-pre-wrap">
            {messages[messages.length - 1]}
          </div>
        )}
      </div>
      {isLoading && <Loader />}
      <div className="w-full mt-2 ">
        <textarea
          type="text"
          className="w-full border-2 border-black rounded-md p-2 mt-6 focus:border-none"
          placeholder="Ask me to write anything..."
          ref={inputRef}
          onKeyUp={handleKeyPress}
        />
      </div>
    </div>
  );
};

export default Chat;
