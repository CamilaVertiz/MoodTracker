import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import App from '../App';
import Profile from '../components/Profile'
import Login from '../components/Login'

const Root = () => { 
  return (
    <Router>
      <App/>      
      <Switch>        
        <Route path="/login">
          <Login/>
        </Route>
        <Route path="/profile">
          <Profile/>
        </Route>
      </Switch>
    </Router>  
  )
}

  export default Root