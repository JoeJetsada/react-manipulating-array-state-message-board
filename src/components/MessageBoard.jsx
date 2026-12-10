import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  function handleSubmit() {
    if (message.trim() === "") return;
    setMessages([...messages, { id: crypto.randomUUID(), text: message }]);
    setMessage("");
  }

  function handleDelete(id) {
    setMessages(messages.filter((msg) => msg.id !== id));
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <h1>{msg.text}</h1>
            <button className="delete-button" onClick={() => handleDelete(msg.id)}>
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
