import React from 'react'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="App">
      <nav class="navbar">    
        <ul class="navbar-nav mr-auto">
          <li class="nav-item px-1">
            <Link to="/">Mood Tracker</Link>
          </li>
          <li class="nav-item px-1">
            <Link to="/profile">Profile</Link>
          </li>
          <li class="nav-item px-1">
            <Link to="/login">Login</Link>
          </li>  
        </ul>
      </nav>
    </div>
  );
}

export default App;
