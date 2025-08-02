
import { useEffect, useState } from 'react';
import './App.css';
import { fetchCurrentUser, getToken } from './services/ApiService';
import UserContext from './contexts/UserContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Registration from './pages/Registration';
import Home from './pages/Home';
import Items from './pages/Items';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Orders from './pages/Orders';
import Navbar from './components/Navbar';
import NotFound from './pages/NotFound';
import OrderPage from './pages/OrderPage';
import { OrderPopupProvider } from './contexts/OrderPopupContext';
import OrderPopup from './components/OrderPopup';
import Checkout from './pages/Checkout';
import ThankYouPage from './pages/ThankYouPage';



function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isRequestToGetCurrentUserDone, setIsRequestToGetCurrentUserDone] = useState(false);

  const updateCurrentUserContext = (user) => {
    console.log("currentUser", user);
    setCurrentUser(user);
  }

  const getCurrentUserForContext = async () => {
    try {
      if (localStorage.getItem("token")) {
        const { data } = await fetchCurrentUser();
        updateCurrentUserContext(data);
      }
    }
    catch (err) {
      console.error("Error fetching current user", err);
    }
    setIsRequestToGetCurrentUserDone(true);
  }


  useEffect(() => {
    getCurrentUserForContext();
  }, []);



  return (
    <UserContext.Provider value={{ currentUser, updateCurrentUserContext, isRequestToGetCurrentUserDone }}>
      <Router>
        <OrderPopupProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/items' element={<Items />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/profile" element={
              <PrivateRoute>
                <Profile user={currentUser} />
              </PrivateRoute>
            }
            />
            <Route path='/favorites' element={
              <PrivateRoute>
                <Favorites />
              </PrivateRoute>
            }
            />
            <Route path='/orders' element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            }
            />
            <Route path='/orders/:orderId' element={
              <PrivateRoute>
                <OrderPage />
              </PrivateRoute>
            }
            />
            <Route path='/checkout' element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }
            />
            <Route path='/thank-you' element={
              <PrivateRoute>
                <ThankYouPage />
              </PrivateRoute>
            } />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </OrderPopupProvider>
      </Router>
    </UserContext.Provider>
  );

}
export default App;
