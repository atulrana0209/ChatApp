import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: implement login logic
    navigate('/chat');
  };

  return (
    <div className="login-container">
      <h2>Login to Chat</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Username</label>
          <input type="text" placeholder="Enter username" />
        </div>
        <div>
          <label>Password</label>
          <input type="password" placeholder="Enter password" />
        </div>
        <button type="submit">Login / Register</button>
      </form>
    </div>
  );
};

export default Login;
