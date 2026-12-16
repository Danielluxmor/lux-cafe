import api from "./api";

const TOKEN_KEY = "luxCafeToken";
const USER_KEY = "luxCafeUser";

// Login using backend authentication
const login = async (email, password, expectedRole) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  const user = response.data;

  // Check whether the logged-in user has the correct role
  if (user.role !== expectedRole) {
    throw new Error(
      `Access denied. This login is only for ${expectedRole} users.`
    );
  }

  // Save JWT token and user details
  sessionStorage.setItem(TOKEN_KEY, user.token);
  sessionStorage.setItem(USER_KEY, JSON.stringify({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  }));

  return user;
};

// Get currently logged-in user
const getCurrentUser = () => {
  const user = sessionStorage.getItem(USER_KEY);

  return user ? JSON.parse(user) : null;
};

// Check whether a user is logged in
const isAuthenticated = () => {
  return Boolean(sessionStorage.getItem(TOKEN_KEY));
};

// Logout
const logout = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
};

const authService = {
  login,
  getCurrentUser,
  isAuthenticated,
  logout,
};

export default authService;