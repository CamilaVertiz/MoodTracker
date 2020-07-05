import React from 'react'
import { ThemeProvider } from '@material-ui/core/styles'
import theme from './css/theme/theme'
import NavBar from './components/NavBar'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <NavBar />
      </div>
    </ThemeProvider> 
  );
}

export default App;
