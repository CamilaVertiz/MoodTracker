import React from 'react'
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/core/styles'
import theme from '../css/theme/theme'
import NavBar from '../components/NavBar'
import Dashboard from '../components/Dashboard'
import Profile from '../components/Profile'
import Login from '../components/Login'
import SignUp from '../components/SignUp'
import Footer from '../components/Footer'

const fakeAuth = {
  isAuthenticated: false, 
  authenticated(cb){
    this.isAuthenticated = true
    setTimeout(cb, 100)
  },
  singout(cb){
    this.isAuthenticated = false
    setTimeout(cb, 100)
  },
}

const PrivateRoute = ({component: Component, ...rest}) =>(
  <Route {...rest} render={(props) => (
      fakeAuth.isAuthenticated === true ? <Component {...props}/> : <Redirect to='/login'/>
  )}/>
)

const Root = () => {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <NavBar />
        <Switch>
          <Route path="/signup">
            <SignUp />
          </Route>
          <Route path="/login">
            <Login />
          </Route>          
          
          <PrivateRoute path="/profile" component={Profile}/>
          <PrivateRoute path="/" component={Dashboard}/>
        </Switch>
        <Footer />
      </ThemeProvider>
    </Router>
  )
}

export default Root
