import React from 'react';
import Login from './components/Login'
import { Link } from 'react-router-dom'


function App() {
  return (
    <div className="App">
      <nav>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </nav>    
    </div>
  );
}

export default App;
