import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import App from '../App';
import Profile from '../components/Profile'
import Login from '../components/Login'
import Home from '../components/Home'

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
        <Route path="/">          
          <Home/>
        </Route>
      </Switch>
    </Router>  
  )
}

export default Root