import React, { useContext } from 'react'
import '../styles/./Navbar.css'
import UserContext from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom';
import { removeAuthHeaders } from '../services/ApiService';
import CustomLink from './CustomLink';

const Navbar = () => {
    const { currentUser, updateCurrentUserContext, isRequestToGetCurrentUserDone } = useContext(UserContext);
    const navigate = useNavigate();

    const logout = () => {
        setTimeout(() => {
            removeAuthHeaders();
            updateCurrentUserContext(null);
            navigate('/');
        }, 1000);
    }

    return (
        <div className = "navbar">
            <CustomLink to = {'/'}>החנות שלי</CustomLink>
            <div className='navbar-links'>
                {(isRequestToGetCurrentUserDone && !currentUser) && <CustomLink to = {'/login'}>התחבר</CustomLink>}
                {currentUser && 
                <CustomLink to = {'/profile'}>עמוד פרופיל</CustomLink>
                }
                {currentUser && 
                <CustomLink to = {'/items'}>מוצרים</CustomLink>
                }
                {currentUser && 
                <CustomLink to = {'/favorites'}>מועדפים</CustomLink>
                }
                {currentUser && 
                <CustomLink to = {'/orders'}>הזמנות</CustomLink>
                }
                {currentUser && 
                    <button onClick = {logout}>התנתק</button>
                }
            </div>
        </div>
    )
}

export default Navbar