
import api from "./api";

const TOKEN_KEY = "luxCafeToken";
const USER_KEY = "luxCafeUser";

export const login = async (email, password) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  const data = response.data;

  const userData = {
    id: data.id,
    fullName: data.fullName,
    email: data.email,
    role: data.role,
  };

  sessionStorage.setItem(TOKEN_KEY, data.token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(userData));

  return data;
};

export const logout = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
};

export const getCurrentUser = () => {
  const user = sessionStorage.getItem(USER_KEY);

  return user ? JSON.parse(user) : null;
};

export const getToken = () => {
  return sessionStorage.getItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  return Boolean(getToken());
};

const authService = {
  login,
  logout,
  getCurrentUser,
  getToken,
  isAuthenticated,
};

export default authService;
