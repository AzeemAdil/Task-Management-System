
import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  

  const handleSubmit = (e) => {
    e.preventDefault();
   
    console.log({
      email,
      password,
    });

    const payload = {
      email : email,
      password : password
    }

    api.post('/login' , payload)
    .then((response) => {

      console.log("login info posted", response.data); 

      if(response.data.success == true && response.data.userRole == 'user' ){
        window.location.href = '/home'
      }else if(response.data.success == true && response.data.userRole == 'admin'){
        window.location.href = '/adminPanel'
      }
      else if(response.data.success == false){
        alert('wrong password')
        setPassword('')
      }
    })
    .catch((error)=>{console.error('ERROR',error)})

    

  };

  return (
    <>
    <p className='text-white text-[2rem] font-bold text-center py-[36px] ' >ToDo list</p>
    <div className='flex items-center justify-center  bg-[#222831]'>
      <div className='bg-[#222831] px-[24px] py-[32px] rounded-[5px] shadow-2xl shadow-slate-700 w-[400px]'>
        <form onSubmit={handleSubmit}>
          <h2 className='text-white text-[2rem] mb-[20px]'>Login</h2>

          <label htmlFor="email" className='text-white text-[1.25rem]'>Email:</label>
          <br />
          <input
            type="email"
            id="email"
            className='p-[10px] w-full text-black rounded-md mt-[5px] mb-[15px]'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder='Enter Email'
            required
          />
          <br />

          <label htmlFor="password" className='text-white text-[1.25rem]'>Password:</label>
          <br />
          <input
            type="password"
            id="password"
            className='p-[10px] w-full text-black rounded-md mt-[5px] mb-[20px]'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Enter Password'
            required
          />
          <br />

          <button
            type='submit'
            className='bg-[#00ADB5] text-[1.25rem] font-bold w-full py-[10px] rounded-2xl hover:bg-[#027b81] text-white mt-[10px]'
          >
            Login
          </button>
        </form>

        <p className='text-white text-center mt-[15px]'>
          New here?{' '}
          <Link to="/signUp" className='text-[#00ADB5] underline'>
            Sign Up
          </Link>
        </p>
        <p className='text-white text-center mt-[15px]'>
          Forgot Password?{' '}
          <Link to="/forgotPassword" className='text-[#00ADB5] underline'>
            Reset Password
          </Link>
        </p>
      </div>
    </div>
    </>
  );
};

export default Login;
