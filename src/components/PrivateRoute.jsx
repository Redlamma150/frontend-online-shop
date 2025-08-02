import React, {useContext} from 'react'
import { Navigate } from 'react-router-dom';
import UserContext from '../contexts/UserContext';

const PrivateRoute = ({ children }) => {
    const { currentUser, isRequestToGetCurrentUserDone } = React.useContext(UserContext);

if (!isRequestToGetCurrentUserDone) {
  return (
    <div>טוען ...</div>
  );
}

if (!currentUser) {
    return <Navigate to="/login" />;
}
return children;
}

export default PrivateRoute