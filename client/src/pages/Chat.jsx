import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import messageService from '../services/messageService';

const socket = io('http://localhost:5000'); // Note: Replace with actual backend URL later if needed

const Chat = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Fetch initial messages
    const fetchMessages = async () => {
      try {
        const initialMessages = await messageService.getMessages();
        setMessages(initialMessages);
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    };
    fetchMessages();

    // Listen for new messages
    socket.on('receiveMessage', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off('receiveMessage');
    };
  }, []);

  const userString = localStorage.getItem('user');
  const currentUser = userString ? JSON.parse(userString) : null;

  const handleSendMessage = (content) => {
    if (!currentUser) return; // Handle not logged in case
    
    socket.emit('sendMessage', { sender: currentUser._id, content });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Chat Room</h2>
      </div>
      <MessageList messages={messages} currentUser={currentUser} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default Chat;
