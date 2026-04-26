import React from 'react';

const MessageList = ({ messages }) => {
  return (
    <div className="message-list">
      {messages.map((msg, index) => (
        <div key={index} className="message">
          <span className="sender">{msg.sender?.username || 'Unknown'}: </span>
          <span className="content">{msg.content}</span>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
