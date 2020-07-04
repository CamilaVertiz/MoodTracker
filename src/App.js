import React from 'react'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="App">
      <nav>        
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </nav>    
    </div>
  );
}

export default App;
