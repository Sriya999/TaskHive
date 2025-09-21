import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = {
  // Board API calls
  getBoards: () => axios.get(`${API_URL}/boards`),
  getBoard: (id) => axios.get(`${API_URL}/boards/${id}`),
  createBoard: (board) => axios.post(`${API_URL}/boards`, board),
  updateBoard: (id, board) => axios.put(`${API_URL}/boards/${id}`, board),
  deleteBoard: async (id) => {
    if (!id || typeof id !== 'string') {
      throw new Error('Invalid board ID');
    }

    const url = `${API_URL}/boards/${id}`;
    try {
      console.log('Sending DELETE request to:', url);
      const response = await axios({
        method: 'DELETE',
        url: url,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Delete response:', response);
      return response;
    } catch (error) {
      console.error('Delete request failed:', error);
      if (error.response) {
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
      }
      throw error;
    }
  },

  // Task API calls
  getTasks: (boardId) => axios.get(`${API_URL}/tasks/board/${boardId}`),
  createTask: async (task) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, task);
      return response;
    } catch (error) {
      console.error('API Error:', error.response?.data || error.message);
      throw error;
    }
  },
  updateTask: (id, task) => axios.put(`${API_URL}/tasks/${id}`, task),
  deleteTask: (id) => axios.delete(`${API_URL}/tasks/${id}`),
  moveTask: (moveData) => axios.post(`${API_URL}/tasks/move`, moveData),
};