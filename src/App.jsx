import './App.css'
import Login from './components/login'
import Profile from './components/profile'
import UserContextProvide from './context/UserContextProvider'

function App() {
 

  return (
    <UserContextProvide>
     <Login/>
     <Profile/>
    </UserContextProvide>
  )
}

export default App
