import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages, currentUser }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="message-list">
      {messages.map((msg, index) => {
        const isOwnMessage = msg.sender?._id === currentUser?._id || msg.sender === currentUser?._id;
        return (
          <div key={index} className={`message-wrapper ${isOwnMessage ? 'sent' : 'received'}`}>
            <div className="message">
              {!isOwnMessage && <span className="sender-name">{msg.sender?.username || 'Unknown'}</span>}
              <div className="bubble">
                <span className="content">{msg.content}</span>
                <span className="timestamp">
                  {new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
