import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie'


function Protected(props) {
  const navigate = useNavigate();
  const { Component } = props;

  useEffect( () => {
    let token  = Cookies.get('token');
    if (!token){
        navigate('/login')
    }
  })

  return (  
    <Component />
  );
}

export default Protected;
