import React, { useContext } from 'react'
import '../styles/Home.css'
import { Link } from 'react-router-dom'
import UserContext from '../contexts/UserContext';

const Home = () => {

  const { currentUser } = useContext(UserContext);
  console.log("Home - currentUser:", currentUser);


  return (
    <div className="home-container">
        <div className='home-hero'>
            <h1>ברוכים הבאים לחנות שלי</h1>
            <p>גלו את מבחר המוצרים הרחב שלנו, מצאו את הפריטים האהובים עליכם והתחילו לקנות עוד היום!</p>
            <div className='home-buttons'>
                <Link to= "/items" className='home-btn'>עיין בפריטים</Link>
                {!currentUser && (
  <Link to="/login" className="home-btn secondary">התחברות</Link>
)}

            </div>
        </div>
    </div>
  )
}

export default Home