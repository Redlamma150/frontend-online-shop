import React, { useContext, useState } from 'react'
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import UserContext from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser, login } from '../services/ApiService';
import '../styles/LoginForm.css';

const LoginForm = () => {
    const {updateCurrentUserContext} = useContext(UserContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); 

    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            setError("Please enter username and password.");
            setTimeout(() => {
                setError("");
            }, 3000);
            return;
        }
        try {
           await login({ username: username, password: password });
           const { data } = await fetchCurrentUser();
           updateCurrentUserContext(data);
           navigate('/');
           } catch (err) {
            console.log(err);
                if (err.response?.status === 403 || err.response?.status === 500)  {
                setError(err.response.data);
            }
            if (err.code == 'ERR_NETWORK') {
                setError("Network error. Please try again later.");
            }
            setTimeout(() => {
                setError("");
            }, 3000);
        }
    }
            
  return (
   <form className='login-form' onSubmit={handleSubmit}>
    <h2>Login</h2>
    <input
     type="text"
     placeholder="username"
      value={username}
       onChange={(e) => setUsername(e.target.value)} />
    
    <div className="password-wrapper">
        <input
         type={showPassword ? 'text' : 'password'} 
        placeholder="password"
         value={password}
          onChange={(e) => setPassword(e.target.value)}
         className="with-icon"
         />
         <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
            {showPassword ? <VisibilityIcon style={{ fontSize: "20px" }}/> : <VisibilityOffIcon style={{ fontSize: "20px" }}/>} 
         </span>
    </div>

    {error && <p className='error-text'>{error}</p>}

    <button type='submit'>התחבר</button>
    <button type='button' onClick={ () => navigate('/register')}>הרשמה</button>
    </form>
  );
};
  
export default LoginForm