import './App.css'
import Home from './Home'
import ThemeProvider from './ThemeProvider'
import StudentProvider from './StudentProvider'

function App() {


  return (
    <>
      <ThemeProvider>
        <StudentProvider>
          <Home></Home>
        </StudentProvider>
      </ThemeProvider>
    </>

  )
}

export default App