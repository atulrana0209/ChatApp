# Full-Stack Real-Time Chat Application

A complete real-time chat application built with React, Node.js, Express, Socket.IO, and MongoDB. 

## Environment Variables

Before running the application, you need to set up your environment variables. 
Create a `.env` file inside the `server/` directory and add the following keys:

```env
# server/.env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/chat-app  # Replace with your MongoDB Atlas URI if hosting remotely
JWT_SECRET=your_super_secret_jwt_key_here     # Replace with a strong, secure random string
```

*(Note: If you don't create a `.env` file, the app will fall back to default development values: local MongoDB at port 27017 and a fallback JWT secret).*

## Running the Backend

The backend is built with Node.js, Express, and Socket.IO.

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd server
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   # To run normally:
   npm start
   
   # Or, to run with nodemon for hot-reloading during development:
   npm run dev
   ```

The server will run on `http://localhost:5000` (or whatever `PORT` you specified in the `.env`).

## Running the Frontend

The frontend is a React application scaffolded with Vite.

1. Open a **new** terminal window and navigate to the frontend directory:
   ```bash
   cd client
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`. 

## Ensure Both Apps Work Together

Once both the backend and frontend servers are running simultaneously:
1. Open your browser and navigate to `http://localhost:5173`.
2. You will be greeted by the Login/Register page.
3. Register a new user (the credentials will be securely hashed in MongoDB).
4. After registering, you will automatically be navigated to the Chat Room.
5. Open a new incognito window (or a different browser) and navigate to `http://localhost:5173`.
6. Register a second user.
7. Send a message from one window — you will see it instantly appear in the other window via Socket.IO! 
8. Upon refreshing the page, all chat history is fetched from MongoDB seamlessly.


---

## Author

Made with ❤️ by **Atul Rana**

- GitHub: https://github.com/atulrana0209
- Email: atulrana0209@gmail.com