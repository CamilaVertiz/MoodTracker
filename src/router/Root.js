import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import App from '../App';
import Profile from '../components/Profile'
import Login from '../components/Login'
import Dashboard from '../components/Dashboard'
import Footer from '../components/Footer'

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
          <Dashboard/>
        </Route>
      </Switch>
      
      <Footer/>
    </Router>  
  )
}

export default Root