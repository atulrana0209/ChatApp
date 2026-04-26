import api from './api';

const getMessages = async () => {
  const response = await api.get('/messages');
  return response.data;
};

const messageService = {
  getMessages,
};

export default messageService;
