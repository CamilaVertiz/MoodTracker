import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Login from './components/Login'
import Profile from './components/Profile'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: 'login', element: <Login /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
])
