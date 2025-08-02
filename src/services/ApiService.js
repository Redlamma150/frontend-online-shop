import axios from "axios";

const BASE_URL = "http://localhost:9000";


const setAuthHeaders = (token) => {
    console.log("token: " + token);
    localStorage.setItem("token", token);
}


export const getToken = () => {
  return localStorage.getItem("token");
};

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
    };
}
    export const removeAuthHeaders = () => {
    localStorage.removeItem("token");
    };

export const register = (user) => {
  return axios.post(`${BASE_URL}/users/api/register`, user); 
}


export const login = async (credentials) => {
    const { data } = await axios.post(`${BASE_URL}/authenticate`, credentials);
    const jwtToken = data.jwt;
    setAuthHeaders(jwtToken);
    return data;    
}

export const fetchCurrentUser = () => {
    return axios.get(`${BASE_URL}/users`, { headers: getAuthHeaders() });
}

export const updateCurrentUser = (updateCurrentUser) => {
    return axios.put(`${BASE_URL}/users`, updateCurrentUser, { headers: getAuthHeaders() });
}

export const deleteCurrentUser = () => {
    return axios.delete(`${BASE_URL}/users`, { headers: getAuthHeaders() });
}

export const changePassword = (oldPassword, newPassword) => {
    return axios.put(`${BASE_URL}/users/change-password`, { old_password: oldPassword, new_password: newPassword }, { headers: getAuthHeaders() });
}

 export const fetchItems = () => {
    return axios.get(`${BASE_URL}/items`);
   }

   export const fetchItemById = (id) => {
    return axios.get(`${BASE_URL}/items/${id}`);
   }

   export const searchItems = (query) => {
    return axios.get(`${BASE_URL}/items/search`);
   }

   export const addFavorite = (itemId) => {
    const token = getToken();
    return axios.post(`${BASE_URL}/api/favorites`, { itemId }, { headers: getAuthHeaders() });
   }

   export const getFavorites = () => {
    return axios.get(`${BASE_URL}/api/favorites`, { headers: getAuthHeaders() });
   }

   export const removeFavorite = (itemId) => {
    const token = getToken();
    return axios.delete(`${BASE_URL}/api/favorites/${itemId}`, { headers: getAuthHeaders() });
   }

   export const isFavorite = (itemId) => {
    const token = getToken();
    return axios.get(`${BASE_URL}/api/favorites/exists/${itemId}`, { headers: getAuthHeaders() });
   }

export const addItemToOrder = (itemId) => {
    return axios.post(`${BASE_URL}/api/orders/add/${itemId}`, null, { headers: getAuthHeaders() });
}

export const decreaseItemQuantity = (itemId) => {
  return axios.put(`${BASE_URL}/api/orders/decrease/${itemId}`, null, { headers: getAuthHeaders() });
}


export const removeItemFromOrder = (itemId) => {
    return axios.delete(`${BASE_URL}/api/orders/remove/${itemId}`, { headers: getAuthHeaders() });
}

export const deleteOrder = (orderId) => {
  return axios.delete(`${BASE_URL}/api/orders/${orderId}`, {
    headers: getAuthHeaders(),
  });
};



export const completeOrder = (address) => {
  return axios.put(`${BASE_URL}/api/orders/complete`, null, {
    headers: getAuthHeaders(),
    params: { address }
  }).then(res => res.data);
};


export const getUserOrders = () => {
    return axios.get(`${BASE_URL}/api/orders`, { headers: getAuthHeaders() });
}

export const getOrderItems = (orderId) => {
  const id = orderId === 'temp' ? 'temp/items' : `${orderId}/items`;
  return axios.get(`${BASE_URL}/api/orders/${id}`, { headers: getAuthHeaders() });
};


export const getTempOrderItems = () => {
  return axios.get(`${BASE_URL}/api/orders/temp/items`, {
    headers: getAuthHeaders()
  });
};


export const getClosedOrders = (orderId) => {
    return axios.get(`${BASE_URL}/api/orders/closed/${orderId}`, { headers: getAuthHeaders() });
}

export const getLatestClosedOrderItems = async () => {
  const { data: orders } = await getUserOrders();
  const closedOrder = orders.find(order => order.status === 'CLOSE');
  if (!closedOrder) throw new Error("No closed order found.");
  const { data: items } = await getOrderItems(closedOrder.id);
  return { items, order: closedOrder };
};






  