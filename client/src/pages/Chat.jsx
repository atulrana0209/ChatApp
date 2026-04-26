import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';

const socket = io('http://localhost:5000'); // Note: Replace with actual backend URL later if needed

const Chat = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on('receiveMessage', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off('receiveMessage');
    };
  }, []);

  const handleSendMessage = (content) => {
    const userString = localStorage.getItem('user');
    if (!userString) return; // Handle not logged in case
    
    const user = JSON.parse(userString);
    socket.emit('sendMessage', { sender: user._id, content });
  };

  return (
    <div className="chat-container">
      <h2>Chat Room</h2>
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default Chat;
