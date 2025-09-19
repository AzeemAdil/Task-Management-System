import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from "./Components/Login"
import MainContainer from "./Components/MainContainer"
import Signup from "./Components/SignUp"
import Home from './Components/MainPage';
import Protected from './Components/protected';
import AdminPanel from './Components/AdminPanel';
import ForgotPassword from './Components/ForgotPassword';

function App() {

  return (
    <>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='home' element={<Protected Component={MainContainer} />}  />
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<Signup />} />
          <Route path="/adminPanel" element={<Protected Component={AdminPanel} />} />
          <Route path="/forgotPassword" element={<ForgotPassword />} />
        </Routes>

        {/* <AdminPanel/> */}
    </>
  )
}

export default App
