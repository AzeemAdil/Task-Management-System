import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie'

const Signup = () => {

  const navigate = useNavigate()

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user')


  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      firstName,
      lastName,
      userName,
      email,
      password,
      role
    });

    const payload = {
      firstName: firstName,
      lastName: lastName,
      userName: userName,
      email: email,
      password: password,
      role: role
    }

    axios.post('http://localhost:5050/signUp', payload, { withCredentials: true })
      .then((response) => {
        console.log("signUp info posted", response);
        alert('you have signed up!')
        navigate('/login')

      })

      .catch((error) => {

        if (error.response.data.message === "already signedup") {
          alert("Already signed up, please login.");
          navigate('/login');
        } else {
          console.error('Error during signup:', error);
          alert("Something went wrong. Please try again.");
        }
      });
    setFirstName('')
    setLastName('')
    setEmail('')
    setUserName('')
    setPassword('')

  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-[#222831]'>
      <div className='bg-[#222831] px-[24px] py-[32px] rounded-[5px] shadow-2xl shadow-slate-700 w-[400px]'>
        <form onSubmit={handleSubmit}>
          <h2 className='text-white text-[2rem] mb-[20px]'>Sign Up</h2>

          <label htmlFor="firstName" className='text-white text-[1.25rem]'>First Name:</label>
          <br />
          <input
            type="text"
            id="firstName"
            className='p-[10px] w-full text-black rounded-md mt-[5px] mb-[15px]'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder='Enter First Name'
            required
          />
          <br />

          <label htmlFor="lastName" className='text-white text-[1.25rem]'>Last Name:</label>
          <br />
          <input
            type="text"
            id="lastName"
            className='p-[10px] w-full text-black rounded-md mt-[5px] mb-[15px]'
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder='Enter Last Name'
            required
          />
          <br />

          <label htmlFor="userName" className='text-white text-[1.25rem]'>Username:</label>
          <br />
          <input
            type="text"
            id="userName"
            className='p-[10px] w-full text-black rounded-md mt-[5px] mb-[15px]'
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder='Enter Username'
            required
          />
          <br />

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
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
